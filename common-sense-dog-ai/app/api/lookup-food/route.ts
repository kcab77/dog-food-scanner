import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { isValidAppRequest } from '@/lib/auth'
import { isAllowed } from '@/lib/ratelimit'

/**
 * Type a food's name → get its real ingredient list (Kyle, 2026-11-27:
 * "add a feature where you can just type the name and the ingredients come up").
 *
 * Claude searches the web for the product's OWN page (the maker first, then a big
 * retailer), copies the ingredient list word for word, and says where it came from.
 * Then this route CHECKS it: the first ingredients must actually appear in the text
 * of a page Claude fetched. If they don't, the answer goes back marked
 * `verified: false` and the app tells the owner to compare it with their bag.
 * Nothing is ever filled in from memory.
 *
 * Cost: roughly 20–35¢ per NEW food on Opus 5.5 (a few web searches at 1¢ each plus
 * the page text). The app saves every verified result to Supabase, so the next person
 * who types the same food gets it free.
 */

export const maxDuration = 60

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_KEY })

const SYSTEM = `You find the OFFICIAL ingredient list for one dog food product.

How to work:
1. Search the web for the exact product. Prefer the manufacturer's own product page. If the maker's page doesn't show the ingredients, use Chewy, Petco, PetSmart or another major retailer's product page for the SAME product.
2. Fetch the page you use, so the ingredient list comes from the page itself.
3. Copy the ingredient list EXACTLY as the page shows it: same order, same words, including every vitamin and mineral at the end. Separate ingredients with commas.

Hard rules:
- Never write an ingredient list from memory or from a similar product. If you can't read the list on a page, the answer is not found.
- The product must match what was asked: same brand, same formula/flavor, same life stage (puppy/adult/senior), same type (dry/wet/freeze-dried). If the request could mean several different products (e.g. "Pro Plan chicken"), don't pick one — return not found and list up to 5 exact product names in "options".
- Dog food only. Not cat food, not treats unless asked.

Reply with ONLY this JSON, no other text:
{"found": true|false, "product_name": "...", "brand": "...", "ingredients": "...", "source_url": "https://...", "processing_method": "Kibble|Wet|Freeze-Dried|Raw|Gently Cooked|Air-Dried|Baked|Dehydrated|Unknown", "options": ["..."], "reason": "short note if not found"}`

type Lookup = {
  found: boolean
  product_name?: string
  brand?: string
  ingredients?: string
  source_url?: string
  processing_method?: string
  options?: string[]
  reason?: string
}

// Lowercase, letters and digits only — so "Chicken Meal," on a page matches "chicken meal".
const norm = (s: string) => s.toLowerCase().replace(/&amp;/g, '&').replace(/<[^>]+>/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim()

/** Do the first few ingredients really appear on the page? */
function appearsIn(pageText: string, ingredients: string): boolean {
  const page = norm(pageText)
  const first = ingredients
    .split(/,|;/)
    .map((s) => norm(s.replace(/\(.*?\)/g, '')))
    .filter((s) => s.length > 2)
    .slice(0, 5)
  if (first.length < 3) return false
  return first.every((ing) => page.includes(ing))
}

function parseJson(text: string): Lookup | null {
  const start = text.indexOf('{')
  const end = text.lastIndexOf('}')
  if (start < 0 || end <= start) return null
  try {
    return JSON.parse(text.slice(start, end + 1)) as Lookup
  } catch {
    return null
  }
}

/** Last resort if Claude's own fetch didn't come back as text: fetch the page here. */
async function fetchPageText(url: string): Promise<string> {
  try {
    const r = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; PawGradeBot/1.0; +https://commonsensedog.com)' },
      signal: AbortSignal.timeout(8000),
    })
    if (!r.ok) return ''
    return (await r.text()).slice(0, 2_000_000)
  } catch {
    return ''
  }
}

export async function POST(req: NextRequest) {
  if (!isValidAppRequest(req)) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  if (!(await isAllowed(req))) return NextResponse.json({ error: 'Too many requests' }, { status: 429 })

  let query = ''
  try {
    const body = await req.json()
    query = String(body?.query ?? '').trim().slice(0, 160)
  } catch {
    /* fall through */
  }
  if (query.length < 3) return NextResponse.json({ found: false, reason: 'Type a little more of the name.' }, { status: 400 })

  const messages: Anthropic.Beta.Messages.BetaMessageParam[] = [
    { role: 'user', content: `Dog food to look up: ${query}` },
  ]
  const fetchedPages: { url: string; text: string }[] = []
  let finalText = ''

  try {
    // Server tools can pause a long turn; send it back to continue (at most 3 times).
    for (let round = 0; round < 4; round++) {
      const response = await client.beta.messages.create({
        model: 'claude-opus-5-5',
        max_tokens: 6000,
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        system: SYSTEM,
        tools: [
          { type: 'web_search_20260209', name: 'web_search', max_uses: 4 },
          // 'direct' so the page text comes back to us and the list can be checked
          // against it; capped so one long page can't run up the bill.
          { type: 'web_fetch_20260209', name: 'web_fetch', max_uses: 3, max_content_tokens: 12000, allowed_callers: ['direct'] },
        ],
        messages,
      })
      // One line per round in the Vercel logs, so the real cost per lookup is visible.
      console.log('lookup-food usage', JSON.stringify({ q: query, stop: response.stop_reason, usage: response.usage }))

      for (const block of response.content) {
        if (block.type === 'web_fetch_tool_result' && block.content.type === 'web_fetch_result') {
          const src = block.content.content.source
          if (src.type === 'text') fetchedPages.push({ url: block.content.url, text: src.data })
        }
        if (block.type === 'text') finalText += block.text
      }

      if (response.stop_reason === 'pause_turn') {
        messages.push({ role: 'assistant', content: response.content })
        finalText = ''
        continue
      }
      if (response.stop_reason === 'refusal') {
        return NextResponse.json({ found: false, reason: "Couldn't look that one up." })
      }
      break
    }
  } catch (err) {
    console.error('lookup-food: Claude call failed', err)
    return NextResponse.json({ found: false, reason: 'Lookup is unavailable right now. Try again in a minute.' }, { status: 502 })
  }

  const result = parseJson(finalText)
  if (!result) return NextResponse.json({ found: false, reason: "Couldn't find that food. Try the brand plus the formula name." })
  if (!result.found || !result.ingredients || !result.source_url) {
    // Fixed wording rather than Claude's own note, so the app always shows a short line.
    const options = (result.options ?? []).filter((o) => typeof o === 'string' && o.length < 160).slice(0, 5)
    return NextResponse.json({
      found: false,
      options,
      reason: options.length
        ? 'That name fits a few foods. Which one is yours?'
        : "Couldn't find that exact food. Try the brand plus the formula name.",
    })
  }

  // The check: the list must be on a page we can read.
  let verified = fetchedPages.some((p) => appearsIn(p.text, result.ingredients!))
  if (!verified) {
    const page = await fetchPageText(result.source_url)
    verified = !!page && appearsIn(page, result.ingredients)
  }

  return NextResponse.json({
    found: true,
    verified,
    product_name: result.product_name || query,
    brand: result.brand || '',
    ingredients: result.ingredients,
    source_url: result.source_url,
    processing_method: result.processing_method || 'Unknown',
  })
}
