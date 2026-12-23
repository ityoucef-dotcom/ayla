# Ayla's World · عالم آيلا

A safe learning app for a 2–3 year old: videos, tap-and-learn cards, games and Islamic words, in Arabic and English.
Runs on iPhone (Safari → Add to Home Screen) and Android (APK). No ads, no accounts, no tracking.

## What's inside
- **Children (v2)**: on first open the app asks the child's name (+ optional Arabic name), girl/boy, age (2–5 or 6–10),
  a friend picture and the language. Several children can share the device; each one's stars, stickers, streak,
  screen time and Listen & Write progress are saved separately. Start screen = "Who is playing?".
- **Listen & Write (استمع واكتب) for 6–10 — a full spelling & grammar path**: 20 Arabic rule levels (short words, الحركات,
  السكون والشدة, المدود, ة/ت/ه, اللام الشمسية, اللام القمرية, التنوين, همزة القطع, همزة الوصل, الهمزة المتوسطة والمتطرفة,
  الألف اللينة, hidden letters هذا/لكن/الله/عمرو, المذكر والمؤنث, المفرد والمثنى والجمع, الضمائر وأسماء الإشارة,
  الماضي والمضارع والأمر, حروف الجر (لـ + ال = لل), جمل مفيدة, Islamic words) and 13 English levels (CVC, sh/ch/th/ck, blends,
  magic e, vowel teams, ar/or/er/ir/ur, double letters, plurals & -ing, silent letters, days/months, a/an & is/are, sentences, Islamic words).
  Each level opens a **rule card** (the rule in simple words + tappable examples + all its words + a video lesson for some),
  then two ways to practise: **👆 Choose** — the app says the word and proposes 3 spellings, the wrong ones built from the
  mistakes children really make (ة↔ه, أ↔ا, ى↔ا, dropped shamsi ل, tanween written as ن, هاذا…); and **✍️ Write** — big
  alphabet keyboard (+ a harakat row on the harakat/tanween levels, graded with the harakat). Rule levels are strict (no "almost"),
  and a mistake shows the rule again. "Fix my mistakes", streaks, stars; parents can open all levels.
- **Illustrated scenes**: meadow (home/learn), night with lanterns & mosque (Islam), sea & balloons (games), space (Listen & Write).
- **Videos (فيديو)**: 233 hand-picked YouTube videos, each tagged for its age (a 2–5 child sees toddler songs and first words; a 6–10 child sees School, science (SciShow Kids…), prophet stories, skip counting and times tables, and no baby songs) (Toyor Baby, Super Simple Songs, Omar & Hana, Zaky, Quran for kids…) in 13 categories (new: Stories & prophets, Science, Quran short surahs, School for 6–10: Arabic spelling lessons, phonics, times tables).
  They play in a **locked player**: the child can't tap YouTube's logo, titles, suggestions or comments, and when a video ends the next one comes from *our* list.
- **Learn (تعلّم)**: big picture cards that talk — animals (with sounds), food, colors, numbers 1–10, shapes, things, body parts, Arabic letters, English ABC.
- **Islam (إسلامي)**: tap-to-hear words (Bismillah, Alhamdulillah, Assalamu alaikum…) with meaning, plus Quran/wudu/dua videos.
  The robot voice never reads Quran — only real reciters do.
- **Play (العب)**: "Find it!" (voice asks, child taps — gets harder slowly), Bubbles (pop and hear the name), Pairs (memory).
- **Stickers**: every 3 stars unlocks a sticker.
- **Human voice (v4.2)**: every word, sentence, story page and dua is pre-recorded with natural neural voices (Arabic: Zariyah, English: Jenny) in `audio/` (3,320 clips); names other than Ayla and anything new fall back to the best device voice. Parents can switch to the phone voice and choose it. To re-record after adding sentences: run `py serve.py`, open `/tools/phrases.html`, then `py tools/record.py` (needs `pip install edge-tts`; only new pieces are recorded).
- **v4 additions**: a new home with big bouncing tiles, a time-of-day greeting and a **word of the day**;
  11 more Learn topics (vehicles with sounds, family, feelings, clothes, vegetables, sea, bugs, weather, home, jobs, opposites)
  with **▶ Show me all** and **🎯 Find it!** on every card set; **📖 Stories**: 8 picture stories read aloud (Bismillah with
  the child's own name, sharing, kindness to animals, the lion and the mouse, tortoise and hare, the ant, the raindrop, good night);
  **🎨 Draw**: colours, rainbow brush, stamps, eraser, colour-in pictures/letters/numbers, save as a picture;
  **🎵 Music**: xylophone, 4 play-along songs, drums; new games **Count**, **Who says?**, **Shadows** and **Math** (6–10);
  **🤲 My daily duas**: 12 everyday duas with tashkeel in the Islam corner.
- **v4.3 safety & calm**: screen time is set **per child** (new children start at the healthy amount for their age: 1 h for 2–5, 2 h for 6–10;
  children already on the device keep what the parent chose). When a child's time is up, switching to another child or adding a new one
  needs a grown-up, even after closing and reopening the app. The parent gate counts wrong answers (after 3 it locks for 1, 2, 4… up to 15 minutes),
  asks a harder question when there is a 6–10 child, and the parent zone asks for a PIN in that case. **Calm mode** (no confetti, no bouncing,
  softer sounds; also automatic with the device's "Reduce motion"). Fonts are now inside the app (no request to Google), a Content-Security-Policy
  allows only the app and YouTube, a privacy notice (`privacy.html`) and "Clear watch history".
- **v4.4 age groups & two languages done properly**: the child's age (2–12) picks one of three home screens –
  **2–4** six giant picture tiles with no words to read, no score, bigger buttons, and a video ends with 🔁 *again* or 🏠 *home*
  (never rolls into the next one); **5–7** the familiar home with Listen & Write and stars; **8–12** a compact home with
  **Continue** (the last section opened). The age moves up by itself each year; parents can pin an age group by hand.
  Language is now *what is learned* plus *which comes first*: Arabic only, Arabic + English, English + Arabic, English only.
  The first language is shown big, spoken first and sets the direction (Arabic-first = right-to-left); each line keeps its own
  direction and names are isolated so punctuation stays put; the back arrow mirrors, video controls don't.
  Number cards can show 1 2 3, ١ ٢ ٣ or both.
- **v4.5 learning that grows**: everything a child does is kept day by day on the device (minutes per section, answers right
  first time, finished lessons) → a **weekly report** in the parent zone (time by section, % learning vs videos, strong skills,
  skills to practise, copyable summary). Every finished lesson plants a flower in the child's **garden**; 20 **badges** for
  things learned (never for time spent); **days this week** (7 dots) instead of a streak that drops to 1; a **daily plan**
  of three small steps for 5–12 that ends with "All done for today" and an idea away from the screen. **Spaced review**: a word
  spelled wrong comes back in Listen & Write after 1, 3 and 7 days ("Review today"). 2–4: a wrong tap gets a soft sound and
  the right picture glows straight away. **Study corner for 8–12** (`js/school.js`, `js/school-data.js`): 8 reading passages
  with questions (4 Arabic, 4 English), 40 grammar questions with explanations, fractions made fresh each time (pictures,
  comparing, adding, "a quarter of 20"), and the seerah in six short chapters in both languages.
- **v5 storybook home**: a soft "clay" look (shine on top, soft shadows, springy presses, touch targets of at least
  52 px); the home tiles fade into the meadow at the bottom instead of being cut off. **Word of the day** opens a
  card: big picture, the word with full harakat, 🔊 hear it, a one-line true fact in Arabic and English
  (`js/wotd-data.js`, 118 words) and a **bonus star once a day**. A star now flies to the counter and the number
  rolls up. **Hold ⚙️ on home** → quick settings: sound effects on/off, say button names aloud on/off, the child's
  name and animal, today's screen time with − / +, and a gentle **"5 more minutes"** warning (on by default).
- **v5.1 richer sections**: **Islam** → 12 everyday manners cards (آدابي: salam, eating, smiling, sneezing, parents,
  asking first, kindness to animals, sharing, telling the truth…) and a **📿 tasbih counter** (5 dhikr, ×3 / ×10 / ×33,
  beads light up; a full circle gives one star per dhikr a day). **Stories** → 3 new value stories (honesty, salam,
  helping at home), and after "The end" every story asks a picture question with a bonus star. **Videos** → a ✓ on
  watched videos, and a star for watching one to the end (once per video, at most 3 a day). **Draw** → ↶ undo
  (15 steps, clear can be undone) and **📒 My drawings**, a gallery kept on the device (IndexedDB, 30 per child).
  The Study corner's code loads only when an 8–12 child opens it.
- **v5.2 updates**: the app checks `version.json` when it opens, when it comes back to the screen and every 30 minutes.
  When a newer version is live, a ✨ "New update" button appears on the home screen (never inside a lesson); one tap
  clears the old app files (not progress, saved videos or drawings) and reloads. Parents can also tap **🔄 Check for
  updates** in quick settings or the parent zone. **To release a version:** raise the number in `version.json`,
  `APP_VERSION` in `js/app.js` and `VERSION` in `sw.js`.
- **v5.3 🚗 Car mode** (hold ⚙️ → Car mode, or the parent zone): listening only, for children in the back seat –
  stories, duas & dhikr, words, letters, in the child's languages, with the recorded voice. Big ⏮ ⏯ ⏭ buttons on a
  dark screen; the car's steering-wheel buttons and its "Now Playing" display (Bluetooth / CarPlay audio) work through
  the Media Session API; the screen stays on while it plays. Not counted as screen time. Videos are never offered in
  the car. (A real CarPlay app icon needs a native iOS app with Apple's CarPlay audio permission – see STORE_CHECKLIST.md.)
- **v5.4 richer activities** (`js/fun.js`, `js/fun-data.js`):
  - **👶 Baby corner (under 2)**: age 1 can now be chosen. Its home has a "play together" note and a 15-minute daily
    limit (WHO / AAP advice: very little screen time under 2, always with a grown-up). Activities: Tap & hear (tap
    anywhere, an animal pops up and says its name and sound), Peekaboo, full-screen Colours, bubbles, music, picture
    cards, lovely words. No stars to chase.
  - **🔤 My letters** (Play, when Arabic is on): First letter (picture → which letter does it start with?), Find the
    letter (hear its name, tap it) and Build the word (tap the letters in order; the joined word appears).
  - **New games**: 🧺 Sort it (two baskets, all ages), 🤔 Odd one out (5+), and Tap & hear / Peekaboo for 2–4.
  - **🌟 Know my deen** (Islam screen): 5 prophet stories (Nuh, Yunus, Ibrahim & Ismail, Musa, Sulayman, peace be upon
    them, each with an end question), the 5 pillars of Islam and 6 of iman, 15 of Allah's beautiful names with
    meanings, the 12 Hijri months (this month is marked), wudu and salah steps (read-along, then put them in order) and
    a 26-question Islamic quiz. Prophets are never pictured (only objects and nature), and no Quran verse is quoted.
  - **🎲 Surprise me!** on every home: opens a random activity that suits the child's age and languages.
- **v5.5 real voices, real sounds, real games** (`js/games.js`, `js/sounds.js`, `audio/sfx/`):
  - **Every sentence is now spoken by the natural neural voice**: stories, prophet stories, story questions, Know my
    deen, word of the day, manners, tasbih, the letter games and every new game line were recorded (about 2,600 new
    clips). The robotic device voice is only a fallback for the child's own name when it is not Ayla.
  - **Real animal and vehicle sounds** (openly licensed recordings from Wikimedia Commons, credits in
    `audio/sfx/CREDITS.md`): "Who says?" now plays the real moo, bark or siren instead of reading out "nee-naw", and
    picture cards, Tap & hear and the garden play the real sound too.
  - **New Play screen with real games**: 🥕 Feed the animal (drag food to the hungry animal; it munches or says "no,
    thank you"), 🎣 Fishing (catch the fish by colour, number or letter), 🧺 Catch the fruit (move the basket),
    🧩 Jigsaw (2×2 up to 4×4 picture puzzles), 🌷 Peekaboo garden (tap the animals that pop up), ✍️ Letter tracing
    (trace Arabic/English letters and numbers with a rainbow brush), plus Pairs and Bubbles.
  - **v5.5.1**: 30 sounds. Real recordings for farm animals, duck, horse and birdsong; sirens (ambulance, police, fire
    truck), horns, the train whistle, bicycle bell, engines, plane, rocket, bee, owl, frog and dove are built from
    scratch by `tools/make_sounds.py` (no copyright). Lion, elephant, monkey, goat and parrot still use the voice.
  - The old quiz games (Find it, Count it, Who says?, Shadows, Sort it, Odd one out, Math stars, My letters) moved to
    **Learn → 🧠 Quiz corner**.
- **v5.6 🌱 Life skills (مهارات الحياة)** (`js/life.js`, `js/life-data.js`): a new home tile with 11 units for everyday life —
  Keeping clean, Staying safe, My feelings, Healthy food, Our earth, Good manners, My day and time, My five senses,
  Move my body, Who helps us? and Money and shopping (4+). Each unit mixes several ways of learning:
  picture steps to put in order (washing hands, brushing teeth, crossing the road, the days of the week, morning and
  bedtime routines), **Right or wrong?** scenes, **What would we do?** role-play choices, sorting into baskets
  (food groups, recycling bins, the five senses), tap-to-hear picture cards with a tip, **How does he feel?** faces,
  **Balloon breathing** to calm down, **Copy me!** movement breaks, a **shop** game paying with coins, and 43 more
  hand-picked videos (new **Life skills** category in Videos). Everything is spoken in Arabic and English with
  feminine/masculine forms, and recorded with the natural voice.
  - **v5.6.1**: no more robot voice for other names. A sentence with a name that has no recording is played by the
    natural voice without the name ("Great job, Sara!" → "Great job!"); a piece with no recording is the only part the
    phone reads; and the first sentence waits for the recordings list instead of falling back to the phone voice.
- **Downloads (📥)**: in the parent zone, save your own video/audio files (or a direct .mp4/.mp3 link) onto the device — they play
  with no internet under Videos → 📥 Saved. YouTube videos cannot be saved (YouTube forbids it). "Make the app work offline"
  stores the app, fonts and every video picture. Progress backup / restore as a file.
- **Parents (⚙️ hold 1.5 s → multiplication question or a 4-digit PIN)**: each child's settings and progress report; language (Arabic / English / both), voice speed, music-free mode,
  daily time limit with a gentle "time to rest" screen, bedtime lock, add your own YouTube links, hide any video, watch history.

## Get the app
- 🍎 **iPhone / iPad**: open https://ityoucef-dotcom.github.io/ayla/ in **Safari** → Share → **Add to Home Screen**.
- 📱 **Android**: https://github.com/ityoucef-dotcom/ayla/releases/download/apps-latest/AylasWorld.apk
- 💻 **Windows**: https://github.com/ityoucef-dotcom/ayla/releases/download/apps-latest/AylasWorld.exe

## Run on this PC
```
py serve.py        # http://localhost:8780
```

## Files
- `index.html`, `css/styles.css`, `js/app.js` (screens, games, parent zone), `js/player.js` (locked YouTube player),
  `js/voice.js` (speech + sound effects), `js/sounds.js` (real animal/vehicle sounds), `js/games.js` (Play games), `js/store.js` (settings on device), `js/data.js` (all videos and cards — edit here to add content),
  `js/dictation.js` + `js/dictation-data.js` (Listen & Write and its word lists), `js/scenes.js` (SVG backgrounds), `js/media.js` (saved videos in IndexedDB + offline pack).
- `sw.js` offline cache — bump `VERSION` on each release.
- `android-app/` Capacitor wrapper; `desktop-app/` Electron wrapper (Windows EXE); `.github/workflows/apps.yml` builds the APK and EXE on GitHub (no Android Studio needed).
- `tools/make_icons.py` redraws the icons. `tools/phrases.html` + `tools/record.py` record the natural voice for every
  sentence (set `HTTPS_PROXY` if you are behind a proxy). `tools/make_sounds.py` builds the sirens, horns and engines;
  `tools/get_sounds.py` fetches the recordings listed in `tools/sounds.json` from Wikimedia Commons and rewrites the
  credits (both need ffmpeg and numpy).
