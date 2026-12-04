# ✅ Checklist: one at a time

Everything still open from this week. Tick a box when it's done. Newest items are at the top of each group.

## Done this session (Dec 4)

- [x] "Rate us" prompt after the 3rd scan (Apple's own sheet; shows only in App Store builds, not TestFlight)
- [x] TCVM tags on every scan: each protein shows warming / neutral / cooling in color
- [x] Free "Hot dog or cold dog?" quiz (6 questions) on every scan and in Learn › TCVM; every scan then says if the food suits your dog
- [x] Renamed in the app to **Common Sense Dog** ("CS Dog" under the home-screen icon). Bundle ID unchanged.
- [x] App Store listing v2 drafted (docs/APP_STORE_LISTING.md, top section)
- [x] Pushed to GitHub (morning push); website up
- [x] **TCVM AI:** Dr. Judy's 4 TCVM videos became 29 AI answers + a "TCVM & Food Energetics" notebook. 16 older AI answers fixed to your chart (venison warming; pork, turkey, salmon neutral). Live in the AI now; the notebook and blog fix go live with the next push.

## Needs you

1. [ ] **Trademark check (before you submit the new name).** No "Common Sense Dog" registration turned up. Look at two neighbors yourself at [tmsearch.uspto.gov](https://tmsearch.uspto.gov):
   - Common Sense Media's "COMMON SENSE" marks: they cover apps and rating services.
   - "COMMONSENSE NUTRITION VALIDATED BY MODERN SCIENCE": animal supplements; owner not shown.

   A quick trademark-attorney clearance is worth it before you file your own mark.
2. [ ] **OK the App Store listing v2** (docs/APP_STORE_LISTING.md). Paste it into App Store Connect with the next submission. The new name goes live when Apple approves it.
3. [ ] **OK the quiz questions** (lib/tcvmDog.ts). They're built from your TCVM infographic and your vault TCVM note, because your "TCVM" notebook isn't in Drive.
4. [ ] **Export your NotebookLM notebooks to Drive** › "NOTEBOOK LM" (TCVM first, then the Dr. Judy and Dr. Becker ones).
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
- [ ] **Website:** check commonsensedog.com for any "PawGrade" text and rename it.
- [ ] **Replace the garbled probiotics and gut-health infographics** (AI text errors like "Kibble Conumibum").
- [ ] **Leftover name changes:** Amazon Associates store name; your App Store Connect app name (you do this one).
