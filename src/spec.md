# Specification

## Summary
**Goal:** Produce a final, installable Android release APK from the existing WebView wrapper project under `frontend/android` for download and testing.

**Planned changes:**
- Ensure the Android Gradle project under `frontend/android` builds successfully with `./gradlew assembleRelease`.
- Generate a release APK in the standard Gradle output directory for distribution/testing.

**User-visible outcome:** A downloadable release APK is available that installs on an Android device/emulator and launches the WebView wrapper loading the currently configured PWA URL.
