# ✅ Checklist: one at a time

Everything still open from this week. Tick a box when it's done. Newest items are at the top of each group.

## Done this session (Dec 4)

- [x] "Rate us" prompt after the 3rd scan (Apple's own sheet; shows only in App Store builds, not TestFlight)
- [x] TCVM tags on every scan: each protein shows warming / neutral / cooling in color
- [x] Free "Hot dog or cold dog?" quiz (6 questions) on every scan and in Learn › TCVM; every scan then says if the food suits your dog
- [x] Renamed in the app to **Common Sense Dog** ("CS Dog" under the home-screen icon). Bundle ID unchanged.
- [x] App Store listing v2 drafted (docs/APP_STORE_LISTING.md, top section)
- [x] Pushed to GitHub (morning push); website up
- [x] **Recall watch (Dec 5):** your Daily Dog Lesson email (sent about 12:08 AM ET, shown at your first message after 4:45 AM) now ends with "🚨 Recall watch": any new raw, freeze-dried, kibble, canned or treat recall from the last 7 days. It lists product, lots, reason, date and the official FDA or company notice link, or says "No new recalls". If it's Primal, Simple Food Project or AllProvide, it says "⚠️ HERSHEY'S FOOD" first. First run: tonight.
- [x] **Reference cards open full screen** (tap, pinch to zoom). In the next build.
- [x] **TCVM AI:** Dr. Judy's 4 TCVM videos became 29 AI answers + a "TCVM & Food Energetics" notebook. 16 older AI answers fixed to your chart (venison warming; pork, turkey, salmon neutral). Live in the AI now; the notebook and blog fix go live with the next push.

## Needs you

1. [ ] **Trademark check (before you submit the new name).** No "Common Sense Dog" registration turned up. Look at two neighbors yourself at [tmsearch.uspto.gov](https://tmsearch.uspto.gov):
   - Common Sense Media's "COMMON SENSE" marks: they cover apps and rating services.
   - "COMMONSENSE NUTRITION VALIDATED BY MODERN SCIENCE": animal supplements; owner not shown.

   A quick trademark-attorney clearance is worth it before you file your own mark.
2. [ ] **OK the App Store listing v2** (docs/APP_STORE_LISTING.md). Paste it into App Store Connect with the next submission. The new name goes live when Apple approves it.
3. [ ] **OK the quiz questions** (lib/tcvmDog.ts). They're built from your TCVM infographic and your vault TCVM note, because your "TCVM" notebook isn't in Drive.
4. [ ] **Export your NotebookLM notebooks to Drive** › "NOTEBOOK LM" (TCVM first, then the Dr. Judy and Dr. Becker ones).
4b. [ ] **Upload build 78 (built, not uploaded).** Apple rejected the saved upload key. In Terminal: `cd ~/Documents/Projects/dog-food-scanner && npx eas submit -p ios --id ee42f212-d74d-4ef1-b52f-3ae6f4316d69`, sign in with your Apple ID, and let EAS make a new key. Then in App Store Connect: add build 78 to 1.9.4 → Submit for Review.
4c. [ ] **Learn → website? (Kyle, Dec 5: "maybe we can put the learn on my website and just focus on the food… food and TCVM.")** Say yes and I'll do it in the next update: the app keeps scan + score + kibble grade + TCVM + the bowl upgrades + AI chat; the Learn tab becomes a link to the website (hidden, not deleted). The topics get the bubble/spiderweb layout there, with the evidence cards kept as they are.
5. [ ] **New build (EAS) + TestFlight.** Needed for the rating prompt (new native piece), the rename, the quiz and all the Learn changes.
6. [ ] **Push today's commits to GitHub.** Waiting for your OK, since a push also rebuilds the website.
6b. [ ] **Hershey page on the website (Health A–Z):** your Dec 1 vault edit (gum spot, manuka, kelp idea, "Reminder email set for 2026-12-08") hasn't been synced to the site yet. OK to publish as is, or trim the reminder line first?
7. [ ] **Glance at the Vercel dashboard** to confirm the Dec 4 deploy built. I couldn't see it from here.
8. [ ] **Daily Dog Lesson on Sonnet?** It stays on Opus until you say.
9. [ ] **AI chat plan:** pick from the recommendation in chat.
10. [ ] **"Fat isn't the enemy" card:** 5% or 16% carbs? Plus a photo of Hershey.
11. [ ] **Omega section:** OK the draft in docs/FISH_OIL_FACTCHECK.md.
12. [ ] **Lipoma prevention:** keep or drop "cut duck and green-lipped mussel"?
13. [ ] **Leftover doses in kept topics:** "remove the rest of your ❌ picks"?
14. [ ] **Lipoma remedy doses:** which come back (sources now named; docs/NUMBERS_LIST.md).
15. [ ] **Drinking water:** which line the app takes (your Kyle's Take doc).
16. [ ] **Fill your "Your take" column** in the [Kyle's Take doc](https://claude.ai/artifact/6yFtMYZrXcULv9J2uWaBPr).
17. [ ] **Read up on TCVM** (book suggestion in chat).

## I build next (say "go" on any)

- [ ] **Prices → value-based alternatives.**
  - Step 1: save the prices people type in the value check. Needs a new Supabase table.
  - Step 2: "better for the same money" suggestions once there's enough price data.
- [ ] **AI chat upgrade** (after you pick a plan).
- [ ] **Website topic map:** Learn topics as bubbles in a web (tap a bubble to open that part: facts, watch-out, Hershey, budget, evidence). Evidence cards stay as they are. Waits on 4c.
- [ ] **Website:** check commonsensedog.com for any "PawGrade" text and rename it.
- [ ] **Replace the garbled probiotics and gut-health infographics** (AI text errors like "Kibble Conumibum").
- [ ] **Leftover name changes:** Amazon Associates store name; your App Store Connect app name (you do this one).
