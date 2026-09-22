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
  <a href="assets/ReelNarcotics-v2.4.7-Release.apk"><img src="https://img.shields.io/badge/Download-APK%20(v2.4.7%20Build%2021)-059669?style=for-the-badge&logo=android&logoColor=white" alt="Download APK"></a>
  <img src="https://img.shields.io/badge/Privacy-100%25%20Offline-0B0F19?style=for-the-badge&logo=shield&logoColor=white" alt="100% Offline">
  <img src="https://img.shields.io/badge/Multi--OEM-Certified-1E293B?style=for-the-badge&logo=android&logoColor=34D399" alt="Multi-OEM">
</p>

---

## 🌐 Live Product Website
Visit the live portal to explore interactive guides, OEM walkthroughs, and download releases:  
👉 **[https://reel-narcotics.vercel.app/](https://reel-narcotics.vercel.app/)**

---

## 📱 Visual Showcase (v2.4.7 Production Build)

Live screenshots captured directly on Android:

| Focus Command Center | Surgical Content Shield | Focus Intelligence Ledger | Settings & Habit Loop |
| :---: | :---: | :---: | :---: |
| <img src="assets/screenshot_home.png" width="220" alt="Home Dashboard" /> | <img src="assets/screenshot_shields.png" width="220" alt="Content Shield" /> | <img src="assets/screenshot_stats.png" width="220" alt="Focus Intelligence" /> | <img src="assets/screenshot_settings.png" width="220" alt="Settings & Notifications" /> |
| **Live Focus Lock**<br>Countdown timer, status badge, and instant friction unlock challenges. | **S++ Hard Enforcement**<br>Individual toggles for YouTube Shorts, Reels, TikTok, Spotlight, and Adult Web. | **Local SQLite Ledger**<br>7-day interception graphs, kicks by target, 100% private. | **Daily Habit Engine**<br>Morning Focus Pledge (8 AM), Evening Victory Digest (9 PM) & Themes. |

---

## 🛡️ Key Features & Fixes in v2.4.7 (Build 21)

* 🌙 **Bedtime Shield Absolute State Fidelity & 0ms Toggle**: Instant in-memory state reflection (0ms latency) ensures that toggling Bedtime Shield OFF immediately stops all bedtime blocks and toast notifications, even if the current wall clock time is within the 11:00 PM – 6:30 AM window.
* 💾 **App-Scope Asynchronous Persistence**: Settings mutations execute within `externalScope` so switching away from the app or backgrounding never cancels DataStore disk writes mid-flight.
* 🔄 **Continuous Reactive DataStore Flow**: Upgraded `SettingsRepository` to stream preferences continuously with corrupt preference recovery fallback.
* 🛡️ **Triple-Gate Policy Hardening**: `NuclearProtectionPolicy` and `ZenithAccessibilityService` strictly require `bedtimeShieldEnabled == true` before checking bedtime hours or displaying bedtime alert toasts.
* 🎯 **Standard Focus Lock Toggle Fidelity**: Evaluates user's configured Content Shield toggles, honoring individual choices without forcing unselected feeds.
* 📚 **YouTube Search & Study Immunity**: Removed carousel shelf (`reel_recycler`) from active player IDs; searching educational content (PW / Physics Wallah, JEE, NEET, lectures) with inline Shorts shelves will never trigger false blocks.
* ⚡ **Surgical Dismissal & Anti-Launcher Dump**: Feed & search shorts dismiss cleanly via surgical `BACK` navigation without abruptly killing host apps (YouTube / Instagram); home screen ejection is strictly reserved for dedicated bottom navigation tabs.
* 📸 **Instagram Stories & Explore Immunity**: Decoupled 24-hour status stories (`reel_viewer`) and explore grid thumbnails from the Reels viewer so friends' stories are never falsely blocked.
* 🌐 **Adult Domain Pattern Hardening**: `BrowserUrlDetector` detects modern TLDs (`.cam`, `.sex`, `.adult`, `.porn`, `.xxx`) accurately.
* 🎓 **Educational App Immunity**: Whitelisted Physics Wallah, Unacademy, Khan Academy, Coursera, Udemy, Doubtnut, Allen, Testbook from short-form inspection.
* ☢️ **Selective Nuclear Lock Shield**: Armed Nuclear Lock enforces selected platforms and adult content with Device Admin anti-tamper.
* 🔒 **100% Offline & Private**: Zero telemetry, zero analytics, zero cloud accounts, and zero tracking.

---

## 📲 Download & Installation

1. **Download APK**: Download [`ReelNarcotics-v2.4.7-Release.apk`](assets/ReelNarcotics-v2.4.7-Release.apk) (11.3 MB).
2. **Install**: Tap the downloaded APK. If prompted with *"Install unknown apps"*, tap **Settings → Allow from this source → Install**.
3. **Activate**: Launch Reel Narcotics and follow the OEM-tailored setup assistant.

---

## 📄 License
Released under the [Apache 2.0 License](LICENSE).
