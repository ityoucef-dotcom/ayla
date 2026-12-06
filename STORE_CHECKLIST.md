# Putting Ayla's World in the app stores — checklist

The app already works from the links in the README: the iPhone home-screen app, the test APK and the Windows EXE.
The app stores are optional. This page lists what is ready, what only you can do, and the real risks.

## Already done in the app
- No ads, no accounts, no analytics, no tracking. All data stays on the device (see `privacy.html`).
- Parent gate before settings, downloads and links out. It locks after 3 wrong answers, and a PIN can be set.
- Screen-time limits per child, a bedtime lock, calm mode, and age groups 2–4 / 5–7 / 8–12.
- Privacy notice page: `https://ityoucef-dotcom.github.io/ayla/privacy.html` (an app store needs this URL).
- Backups can be locked with a password.
- The build can make a **signed release** for Google Play once you add the signing secrets (below).

## Decisions only you can make
1. **Developer account.** Google Play costs a one-time fee and Apple charges a yearly fee (check the current prices on their sites).
   The account holder's name is shown on the store page.
2. **Contact email** for the store page. The privacy notice currently points to GitHub issues.
3. **Videos.** Many lessons are YouTube videos made by other channels. Before a store release, read the
   *YouTube API Services Developer Policies*. They have rules about covering or changing the player (this app puts a
   shield over it so children can't tap out) and about apps made for children. The safest path is to have the core
   lessons in your own or licensed videos.
4. **Recorded voices.** The 3,320 clips were made with Microsoft's online neural voices through the free `edge-tts` tool.
   That is fine for family use. For a public or paid release, check Microsoft's terms, or re-record with a licensed
   text-to-speech service (for example Azure Speech, which has the same voices) or with a real narrator.

## Google Play (Android)
1. Make a signing key once, on any computer with Java:
   `keytool -genkeypair -v -keystore ayla-release.jks -alias ayla -keyalg RSA -keysize 2048 -validity 10000`
   Keep the file and the passwords safe. If they are lost, you can never update the app again.
2. In GitHub → the repository → Settings → Secrets and variables → Actions, add:
   - `ANDROID_KEYSTORE_BASE64` – the .jks file as base64 (`base64 -w0 ayla-release.jks` on Linux, `certutil -encode` on Windows)
   - `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` (`ayla`), `ANDROID_KEY_PASSWORD`
3. Run **Actions → Build apps → Run workflow**. The run then also produces `AylasWorld-release.aab` (artifact
   *play-store-release*). Upload that file in the Play Console.
   The public test APK is **not** replaced. A differently signed app cannot update it, and phones would have to uninstall
   it (losing progress). **Save a backup first** if you move a phone from the test APK to the Play Store version.
4. In the Play Console:
   - Target audience: choose the ages (2–12). This puts the app under the **Families policy**.
   - Data safety: "No data collected or shared" for the app itself. Mention that videos play from YouTube.
   - Content rating questionnaire. Ads: **No**. In-app purchases: **No**.
5. Risk: the Android app shows the website (it loads the GitHub Pages address). Google can reject apps that are
   "just a website". If that happens, the fix is to bundle the app files inside the APK (Capacitor `webDir`) and keep the
   website for updates. That is a bigger change, so ask for it if needed.

## Apple App Store (iPhone / iPad)
- A home-screen web app cannot be uploaded as it is. It needs an iOS wrapper (Capacitor iOS), built on a **Mac with Xcode**.
- The **Kids Category** requires: no third-party analytics or ads (✅), a parent gate before links out (✅), and a privacy
  policy (✅).
- Risk: Apple guideline 4.2 ("minimum functionality") often rejects apps that are mostly a website. The offline mode, games
  and recordings help, but bundling the files inside the app makes approval more likely.
- Until then, the Safari "Add to Home Screen" app keeps working and updates itself.

## CarPlay and Android Auto
- The web app plays through the car (Bluetooth or CarPlay audio) and shows on the car's "Now Playing" screen in Car mode,
  but it cannot have its own icon on the CarPlay or Android Auto screen. Only native apps can.
- A CarPlay icon needs: the native iOS app above, plus Apple's **CarPlay audio entitlement** (requested from Apple, approved
  case by case), and a CarPlay "audio app" screen built with Apple's CarPlay templates. Only audio is allowed while
  driving – no videos, no games.
- Android Auto needs the same idea on Android: a native media service in the APK, reviewed by Google.

## Windows
- The EXE is not code-signed, so Windows shows "unknown publisher". Signing needs a code-signing certificate (paid).
  For a family app this is optional.
