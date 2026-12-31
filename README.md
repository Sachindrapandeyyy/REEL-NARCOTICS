# Reel Narcotics for Android

Pause the short video feeds you choose and keep the rest of your apps within reach.

**[Download stable APK](https://reel-narcotics.vercel.app/reel-narcotics-latest.apk)** · [Website](https://reel-narcotics.vercel.app/) · [Current stable version and SHA-256](https://reel-narcotics.vercel.app/latest/update.json) · [Android source](https://github.com/Sachindrapandeyyy/REEL-NARCOTICS-APPLICATION) · [Releases](https://github.com/Sachindrapandeyyy/REEL-NARCOTICS-APPLICATION/releases)

## Android v3.1.0 · Build 42

| Home | Focus Lock | Shields | App Lock | Settings |
| :---: | :---: | :---: | :---: | :---: |
| <img width="180" src="assets/screenshot_home.png" alt="Focus timer"> | <img width="180" src="assets/screenshot_focus.png" alt="Dark mode countdown"> | <img width="180" src="assets/screenshot_shields.png" alt="Feed choices"> | <img width="180" src="assets/screenshot_applock.png" alt="App rules"> | <img width="180" src="assets/screenshot_settings.png" alt="Freezer and battery settings"> |

The screenshots use sample data from Android 15 UI tests. [View the v3.1.0 release and SHA-256](https://github.com/Sachindrapandeyyy/REEL-NARCOTICS-APPLICATION/releases/tag/v3.1.0).

- Set a Focus timer or start a Nuclear session. Review the duration first. Nuclear Mode has no early unlock in the app.
- Assign Focus, Nuclear or 24/7 rules in App Lock. Search keeps your selections.
- During an active session, optional Freezer protection can close a supported freeze menu targeting Reel Narcotics. Device support varies.
- Settings shows Android battery optimization status. If sessions stop early, check the [device guide](https://reel-narcotics.vercel.app/#device-guide).
- Blocking runs on the phone. The direct app uses the internet for updates. [Privacy and permissions](https://github.com/Sachindrapandeyyy/REEL-NARCOTICS-APPLICATION/blob/main/PRIVACY.md)

## Install or update

1. Open the [stable APK](https://reel-narcotics.vercel.app/reel-narcotics-latest.apk) and confirm installation in Android. Existing stable installations can be updated in place.
2. Read the Accessibility disclosure and enable Reel Narcotics Shield if you agree. Select feeds and app rules.
3. The direct build checks for updates when opened. To check manually, open Settings → About & updates → Update.

The [previous preview](preview/changes.html) uses separate storage and has no updater. Install the stable build and use only one Shield at a time.

## Distribution

Vercel serves the website. The release handler reads the [Android repository’s latest release manifest](https://github.com/Sachindrapandeyyy/REEL-NARCOTICS-APPLICATION/releases/latest/download/update.json). Only a higher build for the stable package with a matching versioned download location can replace the bundled release. If GitHub is unreachable or the manifest is invalid, downloads continue from the bundled version.

- `/latest/update.json`, `/update.json` and `/api/releases/latest` share the same feed.
- `/reel-narcotics-latest.apk` and `/assets/reel-narcotics-latest.apk` follow the release selected by that feed.
- To refresh the static fallback, verify the signed APK, then update both aliases, the versioned APK, `latest/update.json` and `releases/<version>/update.json` together. Run `node --test tests/release.test.cjs` before pushing.

[Apache 2.0 license](LICENSE) · [Contact Sachindra](mailto:Sachindrapandey328@gmail.com)
