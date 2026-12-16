# Linglo

A day-by-day language course for iOS and Android. It starts with the writing system, then grammar, vocabulary and conversation, with spaced repetition, an AI tutor and tap-to-translate throughout.

Ten languages: Japanese (12 days, N5), and Korean, Spanish, French, German, Mandarin, Italian, Portuguese, Arabic and English (6 days each, A1).

## Run it

Needs Node 22.13 or newer.

```bash
npm install
cp .env.example .env     # optional: everything works offline without it
npm start                # the Linglo server and Expo together; then press a (Android), i (iOS) or w (web)
```

| Command | What it does |
|---|---|
| `npm test` | Unit tests: scheduler, tokenizer, streaks, stroke checking, sync merging, course content |
| `cd proxy && npm test` | Server tests: sign-in, sync, rate limits |
| `npm run typecheck` / `npm run lint` | TypeScript / ESLint |
| `npm run build:data` | Rebuild kana and kanji JSON from `scripts/kana-source.mjs` |
| `npm run build:courses` | Rebuild every course except Japanese from `scripts/courses/*.mjs` |
| `npm run build:sfx` / `npm run build:lottie` | Rebuild sound effects / celebration animation |

### Expo Go or a development build?

Expo Go runs the app. A few features need a development build (`npx expo run:android`, `npx expo run:ios`, or `eas build --profile development`):

| Feature | In Expo Go |
|---|---|
| Pronunciation scoring | Listen and repeat, no score |
| MMKV storage | SQLite-backed storage instead |
| Home-screen widget | Not shown |
| Sign in with Apple | iOS only, and the server must accept Expo Go's app ID: set `APPLE_AUDIENCE=host.exp.Exponent` while testing |

### Purchases are switched off

Everything is free: no prices are shown, no store is contacted, and `/paywall` goes to the home screen. To bring subscriptions back, set `PURCHASES_ENABLED` to `true` in `src/services/purchases.ts`. Without RevenueCat keys, or in Expo Go, buying is then a mock that unlocks Plus without payment.

### Environment variables (`.env`)

| Variable | Purpose | When empty |
|---|---|---|
| `EXPO_PUBLIC_AI_BASE_URL` | Your Linglo server. `auto` = the one on the computer running Expo, for development; a release needs its https address | Offline dictionary; tutor and accounts say they aren't connected |
| `EXPO_PUBLIC_AUDIO_BASE_URL` | CDN for recorded clips | Device text-to-speech |
| `EXPO_PUBLIC_REVENUECAT_IOS_KEY`, `..._ANDROID_KEY` | RevenueCat public keys, used only when purchases are on | Mock purchases |

Anything starting with `EXPO_PUBLIC_` ships inside the app, so never put a secret there.

### Server: AI, accounts and sync

`proxy/` is a small Node server. It holds the API keys and prompts, makes the pronunciation clips, signs learners in, and stores their progress.

```bash
cd proxy && npm install
cp .env.example .env   # then fill in the two Google keys
npm start         # http://localhost:8787
```

A real phone must be on the same Wi-Fi, and the computer's firewall must let Node accept connections.

- **Tutor**: Google's Gemini Interactions API. Models are tried in the order of `TUTOR_MODELS`; with no Gemini key, the server uses Claude.
- **Pronunciation**: Google Cloud Text-to-Speech. Each clip is kept in `proxy/data/audio`, so a word is paid for once. If it fails, the app uses the device's own voice for that language.
- **Usage**: `curl -H "Authorization: Bearer $ADMIN_TOKEN" http://localhost:8787/admin/usage` shows this month's counts and limits.

Optional settings in `proxy/.env`:

| Variable | Purpose | Default |
|---|---|---|
| `GOOGLE_CLOUD_TTS_API_KEY` | Google Cloud Text-to-Speech | Device voices |
| `LINGLO_TUTOR_API_KEY` | Gemini API | Claude |
| `TUTOR_MODELS` | Gemini models, first choice first | `gemini-3.1-flash-lite`, then two others |
| `MONTHLY_TTS_CHARS`, `MONTHLY_AI_CALLS` | Monthly ceilings for everyone together | 900000, 20000 |
| `TTS_CACHE_MB` | Space for saved clips | 500 |
| `ADMIN_TOKEN` | Password for the usage report | Report is off |
| `RESEND_API_KEY`, `MAIL_FROM` | Email sign-in codes through [Resend](https://resend.com) | New accounts open without confirming the address, and forgotten passwords can't be reset (while developing, the code is printed in the server's terminal) |
| `GOOGLE_WEB_CLIENT_ID` | Google sign-in: the *Web application* [OAuth client](https://console.cloud.google.com/apis/credentials). Phone apps get ID tokens meant for it, and the server checks them with Google's keys | The button says it isn't set up |
| `GOOGLE_ANDROID_CLIENT_ID`, `GOOGLE_IOS_CLIENT_ID` | Only tokens these apps asked for are accepted | Any app's token for the Web client is accepted |
| `GOOGLE_CLIENT_SECRET` | Google sign-in from a web browser, which goes through the server. The Web client also needs `<PUBLIC_URL>/auth/google/callback` as a redirect URI | Browsers can't use Google sign-in |
| `PUBLIC_URL` | The server's `https` address. Google refuses plain network addresses, so phones need this | `http://localhost:8787`: Google works only in a browser on this computer |
| `DAILY_GUEST`, `DAILY_USER`, `DAILY_TOTAL` | AI calls per day for a guest, an account, and everyone together | 30, 300, 2000 |
| `AUTH_SECRET` | Signs sessions | Generated and kept in `proxy/data` |
| `APPLE_AUDIENCE` | App ID that Apple sign-in must be for | `app.linglo.mobile` |
| `ALLOWED_ORIGIN` | Web address allowed to call the server | `http://localhost:8081` |
| `TRUST_PROXY` | Set to `1` behind a reverse proxy | Off |

Every AI call needs a session, and `DAILY_TOTAL` caps your bill. Before going live, set `NODE_ENV=production`, put HTTPS in front, run a single instance, and back up `proxy/data`. For more than one server, replace `store.mjs` with a database.

## How it's organised

```
src/app/         screens and navigation (Expo Router)
src/components/  reusable UI: Button, TappableText, TranslateSheet, AudioButton, DrawPad, Paywall…
src/features/    lesson builder and player, course path, tutor context, widget
src/services/    audio, speech, AI, accounts, sync, translation, purchases, notifications, storage
src/stores/      Zustand state: settings, progress, spaced repetition, chat
src/db/          SQLite (Drizzle) tables behind a small repository interface
src/data/        course content as JSON, read only through index.ts
src/lib/         pure logic: FSRS scheduler, tokenizer, kana, streaks, strokes
scripts/         content generators      proxy/  AI and accounts server
```

Review cards, saved words, chat and cached translations are in SQLite. Settings, XP, streak and lesson progress are in fast key-value storage. Storage names still start with `langify`, the app's old name, so that existing progress is kept.

## Adding content

### A lesson or day

For every language except Japanese, edit `scripts/courses/<id>.mjs` and run `npm run build:courses`; the JSON is overwritten each time.

For Japanese, edit `src/data/courses/ja.json`. Add sentences, vocab or grammar to their lists, then a lesson that points at them by id. Text takes a translation per language: `{ "en": "tea", "es": "té" }`. Run `npm test` afterwards: it catches broken ids, blanks that don't complete a known sentence, and words missing from the dictionary. Exercises are generated; add your own under `exercises`, with the right option first (they are shuffled).

```json
{ "id": "u6-v1", "type": "vocab", "title": "Food", "minutes": 4, "vocab": ["v-ocha", "v-mizu"] }
```

Types: `alphabet`, `grammar`, `vocab`, `conversation`, `kanji`, `politeness`, `review`. Set `"free": false` on a unit to put it behind Plus (when purchases are on).

Write sentences with spaces between words and readings in brackets: `"私[わたし] は 学生[がくせい] です 。"`. Spaces become tap targets and brackets become furigana.

### A language

1. Copy `scripts/courses/es.mjs` to `<id>.mjs` and translate it. Keep the same 72 words and 36 sentences in the same order: other courses use the list as their translations. For a script that needs a reading, write `text|reading` (see `ko.mjs`).
2. Add the id to `IDS` in `scripts/build-courses.mjs` and run `npm run build:courses`.
3. Import the JSON in `src/data/index.ts`, add it to `packs`, and add the language to `src/data/languages.json`.

### Recorded audio

Host clips at the paths in each item's `audio_normal` and `audio_slow`, and set `EXPO_PUBLIC_AUDIO_BASE_URL`. Without clips, Google's voice reads the text, or else the device's, always in the language being learned; if there is none, the app says so. To bundle clips instead, add them to the `bundled` map in `src/services/audio.ts`.

## Not finished yet

- Recorded native audio: no clips exist yet, so speech is synthesised
- A native speaker's review of the nine A1 courses and of the AI-written lessons
- A "Translate" item in the system text-selection menu: needs custom native code
- Weekly leagues

## Credits

Stroke data is from [KanjiVG](https://kanjivg.tagaini.net) © Ulrich Apel, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Fonts are Plus Jakarta Sans and Noto Sans JP (SIL OFL). Lessons, mnemonics, sounds and animations are original.

## Levels

Each language has five levels (A1 to C1, or N5 to N1 for Japanese), chosen on the Courses screen. The first is hand-written (`scripts/courses/`). The chapters of the others are listed in `src/data/syllabus.json`, and their lessons are written by the AI tutor's model the first time someone opens one; the server checks each, keeps it in `proxy/data/lessons/`, and gives everyone the same copy. Delete a file there to have that lesson rewritten. When you change the topics, update `proxy/topics.json` too: the server writes lessons on those topics only.

## Signing in

The app opens on a sign-in page: Google, Apple (iPhone), or an email address and password, or *Continue as guest*. On phones, Google sign-in uses Google's own account picker (`@react-native-google-signin/google-signin`), which needs a development or store build: Expo Go doesn't include it and falls back to signing in through the browser. In Expo Go while developing, connect the phone by USB with USB debugging on: `npm start` runs `adb reverse tcp:8787 tcp:8787`, so the phone reaches the server as `http://localhost:8787`, the address Google sends people back to (it must be an authorised redirect URI of the Web client). Over Wi-Fi alone, set `PUBLIC_URL` to a public https address instead. The app sends Google's ID token to the server, which checks its signature, issuer, expiry and audience before trusting anything in it. If the address already has a Linglo account, the owner enters that account's password, or an emailed code, once to link Google to it; Linglo never silently joins accounts or makes a second one. The app needs `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` and `EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID` in `.env`; the server needs the settings in the table above.

Android development build: `npx eas-cli@latest build --profile development --platform android`, install it, then `npm start` (without `--go`). Google recognises the app by its package name, `app.linglo.mobile`, and the SHA-1 of its signing key (`npx eas-cli@latest credentials -p android` shows it): both must match the Android OAuth client. Store builds signed by Google Play use Play's app-signing key, whose SHA-1 needs its own Android client. Without `RESEND_API_KEY`, new email accounts open straight away, unconfirmed, and forgotten passwords can't be reset; with it, people confirm their address with an emailed code, which also resets forgotten passwords.

## Voice translation

Home has **Speak** and **Listen** buttons. Speak records until you stop talking (or press it again), the server sends the recording to Gemini, which writes down what was said and translates it into the language being learned, and the answer is read aloud with Google's voice. Every step is announced to screen readers and, unless turned off under the options button, spoken aloud; tones mark the microphone switching on and off. Keyboard: Alt+Shift+S and Alt+Shift+L. On iPhone, VoiceOver's two-finger double tap starts and stops recording. Spoken commands: "repeat translation", "translate this", "stop speaking", "start recording", "change language to French". Recordings are not kept. This needs `LINGLO_TUTOR_API_KEY` (Gemini): the Claude fallback is never sent sound.
