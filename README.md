<p align="center">
  <img src="assets/logo.png" width="110" height="110" alt="Reel Narcotics Logo" style="border-radius: 24px; box-shadow: 0 8px 24px rgba(16, 185, 129, 0.25);" />
</p>

<h1 align="center">REEL NARCOTICS</h1>

<p align="center">
  <strong>Break the scroll. Take back your attention.</strong><br>
  <em>Official Web Portal & Distribution Hub for Reel Narcotics (Android)</em>
</p>

<p align="center">
  <a href="https://reel-narcotics.vercel.app/"><img src="https://img.shields.io/badge/Live%20Website-Visit%20Site-10B981?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live Site"></a>
  <a href="assets/ReelNarcotics-v3.0.1-Release.apk"><img src="https://img.shields.io/badge/Download-APK%20(v3.0.1%20Build%2041)-059669?style=for-the-badge&logo=android&logoColor=white" alt="Download APK"></a>
  <img src="https://img.shields.io/badge/Privacy-100%25%20Offline-0B0F19?style=for-the-badge&logo=shield&logoColor=white" alt="100% Offline">
  <img src="https://img.shields.io/badge/Multi--OEM-Certified-1E293B?style=for-the-badge&logo=android&logoColor=34D399" alt="Multi-OEM">
</p>

---

## 🌐 Live Product Website
Visit the live portal to explore interactive guides, OEM walkthroughs, and download releases:  
👉 **[https://reel-narcotics.vercel.app/](https://reel-narcotics.vercel.app/)**

---

## UI preview

[Try the new interface](https://reel-narcotics.vercel.app/#ui-preview) · [14 changes](https://reel-narcotics.vercel.app/preview/changes.html) · [Checksums](preview/SHA256SUMS.txt)

[Reel Narcotics Preview](assets/ReelNarcotics-UI-Preview.apk) (11.7 MB) installs separately as `com.zenith.focus.preview`. It uses v3.0.0 with revised screens, separate app data and no in-app updater. The stable download and OTA manifest stay on v3.0.1 (41). Use only one shield service at a time.

| Home | Shields | Settings |
| --- | --- | --- |
| <img width="200" src="preview/home.png" alt="Focus session controls"> | <img width="200" src="preview/shields.png" alt="Feed controls"> | <img width="200" src="preview/settings.png" alt="Permissions and routines"> |

Screens rendered with sample data in an Android 15 simulation.

### Reproduce the preview

Extract the [UI source](preview/Reel-Narcotics-source.zip), or apply [UI-cleanup.patch](preview/UI-cleanup.patch) to [fb7a69a](https://github.com/Sachindrapandeyyy/REEL-NARCOTICS-APPLICATION/tree/fb7a69ae2a2add0d67ec335aca0ddd5811dad3f1). From that project root apply [preview-build.patch](preview/preview-build.patch) and run `./gradlew :app:assemblePlayStoreRelease` with JDK 17, Android SDK 35 and no production signing credentials. The preview uses a development signature. The [original debug APK](assets/Reel-Narcotics-3.0.0-debug.apk) is intended for clean test devices only and cannot update stable installations.

## 📱 Earlier screenshots (v2.5.0)

Live screenshots captured directly on Android:

| App Lock Shield | Multi-App Picker | Focus Command Center | Surgical Content Shield | Focus Intelligence |
| :---: | :---: | :---: | :---: | :---: |
| <img src="assets/screenshot_applock.png" width="180" alt="App Lock Shield" /> | <img src="assets/screenshot_applock_picker.png" width="180" alt="App Picker" /> | <img src="assets/screenshot_home.png" width="180" alt="Home Dashboard" /> | <img src="assets/screenshot_shields.png" width="180" alt="Content Shield" /> | <img src="assets/screenshot_stats.png" width="180" alt="Focus Intelligence" /> |
| **App Lock Shield**<br>Master toggle, live metrics (Permanent vs Nuclear), and instant rules list. | **Modern App Picker**<br>Instant search, User/System filter chips, and 1-tap mode toggles. | **Live Focus Lock**<br>Warm Ivory design, session countdown, and quick-access cards. | **S++ Hard Enforcement**<br>Individual toggles for Shorts, Reels, TikTok, Spotlight, and Adult Web. | **Attention Insights**<br>57m reclaimed, 7-day pattern bars & interception sources. |

---

## 🛡️ Key Features & Fixes in v2.5.0 (Build 24)

* 🔒 **App Lock Shield Engine**: High-performance $O(1)$ package blocker intercepting unauthorized apps at zero latency and cleanly ejecting them to the home screen with haptic feedback and custom alert notifications.
* 🛡️ **Permanent 24/7 App Locking**: Block addictive apps continuously around the clock with zero bypass capability.
* ☢️ **Nuclear Session App Locking**: Dynamically bind selected apps to active Nuclear Mode sessions. Apps are barred during high-stakes focus sprints and automatically restored when the session concludes.
* 📱 **Modern App Picker & Dashboard**: Clean UI featuring instant search, User vs System app categorization, mode switcher pills (`[ ☢️ Nuclear ]` vs `[ 🔒 Permanent ]`), batch selection, and live metric counters.
* 🔐 **Anti-Tamper Session Protection**: While a Nuclear session is active, App Lock rules and configurations cannot be altered, bypassed, or uninstalled.
* 🎬 **YouTube Long Video Immunity**: Normal YouTube watch pages and fullscreen landscape mode are 100% immune; eliminated false traps from Dislike/Remix buttons and control fade-outs.
* 📦 **Carousel Shelf Disambiguation**: Suggested Shorts shelves below long videos (`reel_container`, `reel_layout`, `shorts_container`) are classified as preview carousels and never trigger active player blocks.
* 💬 **Facebook Messenger & 24h Story Immunity**: Excluded Facebook Messenger from video checks; removed ambiguous `reel_viewer` to ensure 24h status stories are never blocked.
* 📸 **Instagram Home Feed Video Protection**: Refined active Reels viewer detection to dedicated full-screen containers only, ensuring regular video posts on the Home Feed are never interrupted.
* 🔒 **100% Offline & Private**: Zero telemetry, zero analytics, zero cloud accounts, and zero tracking.

---

## 📲 Download & Installation

1. **Download APK**: Download [`ReelNarcotics-v3.0.1-Release.apk`](assets/ReelNarcotics-v3.0.1-Release.apk) (13.6 MB).
2. **Install**: Tap the downloaded APK. If prompted with *"Install unknown apps"*, tap **Settings → Allow from this source → Install**.
3. **Activate**: Launch Reel Narcotics and follow the OEM-tailored setup assistant.

---

## 📄 License
Released under the [Apache 2.0 License](LICENSE).
