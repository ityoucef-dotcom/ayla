# Ayla's World — Improvement & Expansion Plan (ages 2–12)

*Review of the live code (`js/app.js`, `store.js`, `player.js`, `extras.js`, `dictation.js`, `css/styles.css`, Android/Windows wrappers), December 2026.*

**Verdict:** a strong family app for ages 2–10. Its strengths are a privacy-first design (no accounts, no ads, everything stored on the device), real human recordings, Arabic grammar that changes for a girl or a boy, a locked video player, and a well-designed spelling path. It is **not yet ready for ages 2–12 or for app stores**. The biggest gaps are:
1. Only two age tiers. Ages 11–12 are missing, and the 2-year-old and 10-year-old see nearly the same home screen.
2. Screen-time defaults and loopholes.
3. A parent gate that older children can pass.
4. A progress report with no history.
5. "Both languages" mode is laid out left-to-right even though Arabic leads.

### Status (December 2026)
- ✅ **Phase 1** – per-child screen time and age defaults, "other child" loophole closed, gate lock-out + PIN prompt, calm mode, self-hosted fonts, CSP, privacy notice, clear history.
- ✅ **Phase 2** – three age groups with their own home screens, 2–4 video end choice, main/learning language split, RTL/bidi fixes, digit setting.
- ✅ **Phase 3** – daily history + weekly report, skill tracking, badges, garden, gentle streak, daily plan, spaced review, Study corner (reading, grammar, fractions, seerah), gentle feedback for 2–4, Arabic type scale.
- 🟡 **Phase 4** – done: password-locked backups, signed Play Store build (when the secrets are added), `STORE_CHECKLIST.md`.
  Needs your decisions: developer accounts, licensed video and voice for a public release, bundling files inside the apps, an iOS build on a Mac, optional sync and classroom mode.
- Not done yet: recording the new lines with the human voice (the recording service could not be reached from the build machine), real-device testing, per-section on/off and approval queue for videos, school-day/weekend schedules.

---

## 1. Gap analysis

### 1.1 Age segmentation

**Today:** `age: 'little' | 'big'` (2–5 / 6–10). The only differences are the Listen & Write tile and the video filter (`a: 'l' | 'b' | 'all'`). The home screen shows 8–9 tiles with two-language text labels to everyone.

**Proposal: three tiers.** Each tier is a different *shell* (layout + navigation), not just a filter.

| | **Tiny Explorers 2–4** | **Early Readers 5–7** | **Junior Scholars 8–12** |
|---|---|---|---|
| Home | 4 giant tiles (Watch, Learn, Play, Islam); icons + voice, **no text needed** | 6–8 tiles, picture + one word | Dashboard: "Continue", daily plan, subjects, library |
| Touch targets | ≥ 96 px; nothing important within 40 px of the screen edge | ≥ 64 px | ≥ 48 px (standard) |
| Navigation | One level deep; a single big 🏠 button; no swiping needed | Two levels; back + home | Normal app navigation, search, favourites |
| Interaction | Tap only (no drag, no long-press, no keyboard); every tap answers with sound | Tap + simple drag; letter keyboard | Full keyboard, typing, multi-step tasks |
| Feedback | Never "wrong"; a wrong tap gently wiggles, then the right card glows | Retry + hint after 2 tries (already in the Topic Quiz) | Explains *why* (rule card, as Listen & Write does) |
| Rewards | Instant: confetti, sound, sticker | Stars → stickers, avatar items | Badges for mastery, levels, weekly goals |
| Content | Words, sounds, songs, duas, colours/shapes | Phonics, Arabic letters + harakat, numbers to 100, short surahs, stories | Grammar (إعراب basics), reading comprehension, maths to fractions, science, seerah, tajweed basics, typing |
| Session length | 10–15 min, then a "stretch break" animation | 20 min | 30 min focus blocks |

**Concrete code changes**
- `store.js`: replace `age` with `birthYear` (or birth month). The tier is calculated from it, so a child moves up automatically and the parent confirms the change. The parent can still override the tier.
- `app.js`: give each tier its own `SCREENS.home`. Hide stars, the streak counter and text labels in Tiny mode.
- Tag every video and lesson with `minAge` and `maxAge` instead of `l`/`b`.
- **New 8–12 content is required:** reading passages with questions, Arabic grammar beyond spelling, maths (fractions, word problems), seerah/fiqh for kids, a typing tutor, and "make a story" creative writing.

### 1.2 Child safety & privacy (COPPA / GDPR-K / app-store "Families" rules)

**Already good:** no accounts; data only in `localStorage`; the YouTube player uses `youtube-nocookie.com` behind a shield; the Windows app blocks navigation away from allowed sites; parents vet the videos.

**Gaps found in the code**

| # | Issue | Where | Fix |
|---|---|---|---|
| S1 | **The parent gate is too easy for ages 8–12.** `12–19 × 3–9` is grade-3 maths, and a wrong answer only closes the box, so there are unlimited retries. A 4-digit PIN can be guessed by brute force. | `parentGate()` | Require a PIN during setup whenever any child is 7 or older. After 3 wrong tries, lock the gate for 60 s, doubling each time. For non-PIN gates, use word-based instructions an adult can read, e.g. "Type the year 2,019 in numbers". |
| S2 | **Screen-time loophole:** the "Time to rest" screen has an **"Other child"** button, so a child can switch to a sibling's profile and keep playing. | `SCREENS.rest` | After the limit is reached, the profile picker needs the parent gate. Also lock the whole device after a total daily limit. |
| S3 | **The default limit (3 h/day) is above the recommendations.** WHO and the American Academy of Pediatrics say no more than 1 h/day for ages 2–5. | `GLOBAL_DEFAULTS.limitMin = 180` | Set the default per tier: 2–4 → 45 min, 5–7 → 75 min, 8–12 → 2 h. Make the limit **per child** (today it is one global value). Add a break reminder every 20–30 min. |
| S4 | **Google Fonts load from Google's servers**, which sends the device's IP address to Google. A German court ruled this a GDPR violation (2022). | `index.html` | Self-host the two fonts (they are already cached by the service worker, so this is a small step). |
| S5 | **YouTube embeds:** even with `nocookie`, YouTube receives data. Covering the player with a shield may also conflict with the YouTube API developer policies (rules about obscuring the player). | `player.js` | Mention it in the privacy policy. Before submitting to an app store, check the YouTube API Services Developer Policies. Long-term, host your own licensed videos (see 1.3). |
| S6 | **The Android app is a *debug* build** that loads a remote website (`server.url`). It can't go on Google Play, and if the GitHub Pages site were ever hijacked, the app would show whatever is there. | `apps.yml`, `capacitor.config.json` | Build a signed release APK/AAB, bundle the web files *inside* the app, and update the content through checked downloads. Add `allowNavigation` limits and a Content-Security-Policy. |
| S7 | **No Content-Security-Policy** in `index.html`. | `index.html` | `default-src 'self'; frame-src youtube-nocookie.com youtube.com; img-src 'self' i.ytimg.com blob: data:; media-src 'self' blob:`. |
| S8 | **The backup file holds children's names and watch history in plain text.** | `backup()` | Offer an optional password-encrypted backup (WebCrypto AES-GCM). Warn parents before they share the file. |
| S9 | **No privacy policy or parental-consent screen.** Both are required by the Apple Kids Category and Google Play Families. | — | Add a one-page privacy notice ("we collect nothing; data stays on device") and a first-run screen the parent accepts. |
| S10 | **Parent-added YouTube links are not filtered.** A paste can add any video, including YouTube Shorts. | `addVideo()` | Show a preview in the parent zone before it is saved (already partly done); block Shorts and live streams. |
| S11 | **The watch history can't be cleared.** | parent zone | Add "Clear history" and an auto-delete after 30 days (data minimisation). |

### 1.3 Engagement & retention (healthy, not addictive)

**Today:** stars → a sticker every 3 stars (the sticker set eventually runs out); a days-in-a-row streak; confetti; word of the day.

**Missing**
1. **Avatar that grows with the child.** The 12 emoji avatars become a dress-up character (hijab/kufi options, clothes, pets) that the child unlocks with stars. Cosmetic only: never sold, never a loot box.
2. **Mastery badges, not just stars.** "Knows all 28 letters", "Counted to 100", "Learned 12 duas". These come from tracked accuracy, not time spent.
3. **Learning map / garden.** Each finished lesson plants a flower or tree in "Ayla's garden". This shows progress *visually* to children who can't read numbers.
4. **Gentle streaks.** Today one missed day resets the streak to 1, which upsets young children. Use "days this week" (e.g. 4/7) or allow one rest day per week. Never show a streak to the 2–4 tier.
5. **Daily mini-plan for ages 5–12:** "Today: 1 story + 1 Listen & Write + 1 dua." Finishing it ends with a calm closing screen. This builds a habit **with a natural stopping point**.
6. **Spaced review.** Words the child got wrong come back after 1, 3 and 7 days. The mistakes list already exists in `dict.mistakes`, but nothing schedules reviews.
7. **Family and Islamic moments.** Ramadan and Eid modes, a prayer-time reminder card for ages 8+, a "Jumu'ah" Friday surprise, and "Read this story with Mama/Baba" co-play prompts.
8. **Overstimulation guardrails.** Respect `prefers-reduced-motion` in every animation (the CSS only checks it in 2 places). Add a "Calm mode" (no confetti, softer sounds, muted colours) for evenings. Don't autoplay the next video for the 2–4 tier; show "Watch again or go play?" instead.
9. **Frustration guardrails.** After 3 failures, simplify automatically: drop to 2 choices, give a hint, or replay the rule. Track this per skill.

### 1.4 Parent / teacher dashboard

**Today:** stars, streak, minutes today, words written, Listen & Write levels, top mistakes, the last 15 videos watched.

**Missing**
- **History.** `usage` is wiped every day, so there is no weekly or monthly view. Store a small `daily[]` log (date, minutes per section, stars, lessons).
- **Time by section:** videos vs learning vs games. This shows parents whether the app is mostly being used as "a TV".
- **Skill mastery map** for Learn topics, games, Islam and School. Today only Listen & Write is measured; games and Learn cards record nothing.
- **Weekly summary card:** "Ayla learned 14 new words, practised 3 duas, 2 h 10 min total". Can be shared as an image.
- **Content controls:** turn sections and categories on or off per child; mark a whole channel as allowed; an "approve new videos" queue.
- **Schedules:** different limits for school days and weekends; "no videos before homework" (videos unlock after one lesson is done).
- **Teacher/classroom mode (later):** several children on a shared tablet, a class code, export to CSV/PDF. Needs a privacy design with **no cloud by default**.
- **Optional sync between devices** with end-to-end encryption (e.g. an encrypted file the parent saves to iCloud or Google Drive). Keep it optional so the "no account" promise still holds.

---

## 2. Bilingual architecture (Arabic + English, natively)

### 2.1 What exists
- `applyDir()` sets `dir="rtl"` **only when the language is `ar`**. "Both" uses LTR.
- `label()` stacks Arabic over English; the CSS mostly uses logical properties (`inset-inline-end`, `padding-inline-start`); swipes are reversed in RTL.
- Gender-aware Arabic (`g(fem, masc)`), so the app says أحسنتِ to a girl and أحسنتَ to a boy. This is a real strength; few apps do it.

### 2.2 Problems and fixes

**A. Separate the *layout language* from the *content languages*.**
Today one setting (`lang: ar|en|both`) controls everything. Replace it with:
- `uiLang`: `ar` or `en`. Sets the direction, the order of menus and the main labels.
- `learnLangs`: `['ar']`, `['en']` or `['ar','en']`, plus an order. Sets what is spoken and taught.

That way an Arabic-first child learning English gets an RTL layout with English as the second line, and an English-first child learning Arabic gets the reverse.

**B. RTL/LTR mirroring checklist**

| Mirror in RTL | Do NOT mirror |
|---|---|
| Back/forward arrows (today an emoji ➡️/⬅️ swap; use one SVG with `transform: scaleX(-1)`) | Media controls ▶ ⏮ ⏭ (they follow time direction, not reading direction) |
| Progress bars, level paths, step dots | Numbers, clocks, maths equations (`12 × 3`) — keep `direction: ltr` as the gate already does |
| Card carousels and swipe direction (done) | Logos, the mascot, photos |
| Toggle switches, sliders, list chevrons | English words/spelling inside an Arabic screen (wrap them in `<bdi dir="ltr">`) |
| Tile order in grids (automatic with CSS grid + `dir`) | Music xylophone (low → high stays left → right) |

- Wrap **every user-entered name** in `<bdi>` so a Latin name inside an Arabic sentence doesn't scramble punctuation (today `"Hello ${name}"` strings are joined without isolation).
- Replace the remaining physical `left`/`right` CSS (only in decorative scenes, which is fine) and any future ones with logical properties. Add a lint rule (stylelint `liberty/use-logical-spec`).
- Test every screen in three modes: `en`, `ar`, `ar+en`. Add Playwright screenshots for each to CI.

**C. Arabic typography**
- Arabic needs about 10–15 % more font size than Latin at the same visual weight, and more line height (1.6–1.8) when harakat are shown. Today both scripts share the same sizes.
- Add a parent-chosen setting for numerals: Western digits (1 2 3) or Arabic-Indic digits (١ ٢ ٣). It differs by region (Gulf/Levant vs Maghreb). Teach both in "Numbers".
- For beginning readers, use a font with clear dots and harakat. Baloo Bhaijaan works for headings; add a Naskh face (e.g. *Noto Naskh Arabic*) for reading text and dictation.
- Tashkeel: keep full harakat for ages 2–7. Fade them out step by step for ages 8–12 (a "read without harakat" challenge).

**D. Language content, not just translation**
- **MSA (Fusha) for teaching, with dialect awareness.** Keep the recordings in Fusha. Mark video tags by dialect (Gulf, Levantine, Egyptian, Maghrebi) so parents can filter.
- **Culturally native content in each language.** Arabic stories (Juha, Kalila wa Dimna for 8+, prophets' stories) next to English ones, instead of the same story translated.
- **Letter-teaching order:** Arabic letters by shape family (ب ت ث / ج ح خ) with their 4 positional forms (initial, middle, final, alone). English by phonics order (s a t p i n). Don't map one alphabet onto the other.
- **Code-switching prompts for ages 5+:** "What is قطة in English?" turns both languages into a game.
- **Strings:** move all UI text out of templates into `i18n/ar.json` and `i18n/en.json` with gender variants (`{"wellDone": {"f": "أحسنتِ", "m": "أحسنتَ"}}`). This also makes it possible to add French or Urdu later.

**E. Voice**
- Recordings exist only for the name "Ayla". For other children, record a name clip during onboarding (the parent says the name once), then join it with the pre-recorded phrases. This is better than switching to the device voice mid-sentence.

---

## 3. Prioritised roadmap

**Phase 1 — Safety & health (1–2 weeks)**
1. Close the "Other child" loophole; per-child limits; age-based default limits (S2, S3).
2. Stronger gate: required PIN for 7+, lockout after wrong tries (S1).
3. Self-host the fonts; add a CSP and a privacy notice (S4, S7, S9).
4. Calm mode + full `prefers-reduced-motion` support.

**Phase 2 — Age tiers (3–4 weeks)**
5. `birthYear` → three tiers, each with its own home shell and touch-target sizes.
6. Tiny mode: 4 tiles, no text, no score; no autoplay of the next video.
7. Split `uiLang` / `learnLangs`; RTL fixes; `<bdi>`; Arabic type scale; numeral setting.

**Phase 3 — Learning depth & reporting (4–6 weeks)**
8. Daily history log + weekly report; track skills in games and Learn cards.
9. Mastery badges, the learning garden, gentle streaks, daily mini-plan.
10. Spaced review of mistakes.
11. First 8–12 content: reading comprehension, grammar, fractions, seerah.

**Phase 4 — Distribution (when you want app stores)**
12. Signed release builds with the web files bundled inside; Apple Kids Category / Google Play Families review checklist.
13. Replace YouTube with licensed or self-made video for core lessons.
14. Optional encrypted sync; classroom mode.

---

### Success measures (healthy, not addictive)
- % of sessions that end at a natural stopping point (mini-plan done) instead of the time limit.
- Mastery gained per 10 minutes of use, not minutes per day.
- Learning vs video share of time (target ≥ 50 % active learning for ages 5+).
- Number of parent co-play prompts completed.
