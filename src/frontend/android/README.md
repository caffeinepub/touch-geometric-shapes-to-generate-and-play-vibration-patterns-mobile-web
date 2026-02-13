# Vibration Patterns - Android APK Build Guide

This directory contains an Android WebView wrapper project that packages the Vibration Patterns PWA as an installable Android application.

## Prerequisites

Before building the APK, ensure you have the following installed:

1. **Android Studio** (latest stable version recommended)
   - Download from: https://developer.android.com/studio
   - Includes Android SDK and build tools

2. **Java Development Kit (JDK) 8 or higher**
   - Android Studio typically includes a bundled JDK
   - Verify with: `java -version`

3. **Android SDK**
   - Minimum SDK: API 24 (Android 7.0)
   - Target SDK: API 34 (Android 14)
   - Install via Android Studio SDK Manager

## Project Setup

### 1. Configure the PWA URL

Before building, you **must** update the WebView URL to point to your deployed PWA:

1. Open `app/src/main/java/com/vibrationpatterns/MainActivity.kt`
2. Find the line: `webView.loadUrl("https://your-deployed-pwa-url.icp0.io")`
3. Replace `"https://your-deployed-pwa-url.icp0.io"` with your actual deployed PWA URL
4. Save the file

**Example:**
