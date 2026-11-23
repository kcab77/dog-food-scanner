#!/usr/bin/env node
/**
 * App Store Connect numbers — downloads next to scans.
 *
 *   node scripts/asc-report.mjs            # last 30 days
 *   node scripts/asc-report.mjs --days 90
 *
 * Reads ~/Documents/keys/asc-config.json (keyId, issuerId, keyPath, appId, vendorNumber)
 * and the .p8 key it points to. NOTHING secret lives in this repo (it's public).
 * Set up 2026-11-23 (Kyle). Sales reports need the vendor number from App Store Connect →
 * Payments and Financial Reports (top-left).
 */
import fs from 'node:fs'
import os from 'node:os'
import crypto from 'node:crypto'
import zlib from 'node:zlib'

const cfgPath = `${os.homedir()}/Documents/keys/asc-config.json`
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'))
const key = fs.readFileSync(cfg.keyPath.replace(/^~/, os.homedir()), 'utf8')
const days = Number(process.argv[process.argv.indexOf('--days') + 1]) || 30

const b64u = (b) => Buffer.from(b).toString('base64url')
function token() {
  const now = Math.floor(Date.now() / 1000)
  const head = b64u(JSON.stringify({ alg: 'ES256', kid: cfg.keyId, typ: 'JWT' }))
  const body = b64u(JSON.stringify({ iss: cfg.issuerId, iat: now, exp: now + 15 * 60, aud: 'appstoreconnect-v1' }))
  const sig = crypto.sign('sha256', Buffer.from(`${head}.${body}`), { key, dsaEncoding: 'ieee-p1363' })
  return `${head}.${body}.${b64u(sig)}`
}
async function api(path) {
  const r = await fetch(`https://api.appstoreconnect.apple.com${path}`, { headers: { Authorization: `Bearer ${token()}` } })
  return r
}

if (process.argv.includes('--check')) {
  const r = await api(`/v1/apps/${cfg.appId}`)
  const j = await r.json().catch(() => ({}))
  console.log(r.status, r.ok ? `OK — ${j.data?.attributes?.name} (${j.data?.attributes?.bundleId})` : JSON.stringify(j.errors?.[0] ?? j).slice(0, 300))
  process.exit(r.ok ? 0 : 1)
}

if (!cfg.vendorNumber) {
  console.log('Add your vendor number to ~/Documents/keys/asc-config.json ("vendorNumber": "8xxxxxxx").')
  console.log('Find it: App Store Connect → Payments and Financial Reports → top-left.')
  process.exit(1)
}

// Daily SALES summary reports: one gzipped TSV per day. "Units" with product type
// identifier 1/1F = first-time downloads; 7/7F = updates; 3/3F = re-downloads.
const rows = []
for (let i = days; i >= 1; i--) {
  const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10)
  const q = new URLSearchParams({ 'filter[frequency]': 'DAILY', 'filter[reportType]': 'SALES', 'filter[reportSubType]': 'SUMMARY', 'filter[vendorNumber]': cfg.vendorNumber, 'filter[reportDate]': d })
  const r = await api(`/v1/salesReports?${q}`)
  if (r.status === 404) { rows.push({ d, first: 0, updates: 0, redl: 0 }); continue } // no sales that day
  if (!r.ok) { console.log(d, r.status, (await r.text()).slice(0, 200)); continue }
  const tsv = zlib.gunzipSync(Buffer.from(await r.arrayBuffer())).toString('utf8').trim().split('\n')
  const head = tsv[0].split('\t'); const iUnits = head.indexOf('Units'); const iType = head.indexOf('Product Type Identifier'); const iSku = head.indexOf('Apple Identifier')
  const day = { d, first: 0, updates: 0, redl: 0 }
  for (const line of tsv.slice(1)) {
    const c = line.split('\t'); if (cfg.appId && c[iSku] && c[iSku] !== cfg.appId) continue
    const t = c[iType]; const u = Number(c[iUnits]) || 0
    if (/^1/.test(t)) day.first += u; else if (/^7/.test(t)) day.updates += u; else if (/^3/.test(t)) day.redl += u
  }
  rows.push(day)
}
const sum = (k) => rows.reduce((a, r) => a + r[k], 0)
console.log(`\nApp Store — last ${days} days: ${sum('first')} first-time downloads · ${sum('redl')} re-downloads · ${sum('updates')} updates\n`)
for (const r of rows.filter((r) => r.first || r.redl || r.updates)) console.log(`  ${r.d}  downloads ${r.first}  re-downloads ${r.redl}  updates ${r.updates}`)
