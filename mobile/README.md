# Mobile App (Capacitor) Scaffold

Wrap the existing React app into native shells for Android and iOS using Capacitor.

## Why Capacitor
- Reuse the same React build (`client/dist/`).
- Fast path to APK/IPA for demos and distribution.

## Prerequisites
- Node.js 18+
- Android Studio (for Android SDK & emulator)
- Xcode (for iOS builds on macOS)
- Capacitor CLI: `npm i -g @capacitor/cli` (or use npx)

## Initialize
1. Build web assets:
   ```bash
   cd ../client && npm run build
   ```
2. Create Capacitor project inside `mobile/` (run from this folder):
   ```bash
   npx @capacitor/cli init iq-ct-mobile "IQ & Critical Thinking" --web-dir "../client/dist"
   ```
3. Install platforms:
   ```bash
   npm install @capacitor/core @capacitor/android @capacitor/ios
   npx cap add android
   npx cap add ios
   ```

## Development
- Rebuild web when UI changes:
  ```bash
  cd ../client && npm run build
  ```
- Sync and run on device/emulator:
  ```bash
  cd ../mobile
  npx cap sync
  npx cap open android  # Android Studio
  npx cap open ios      # Xcode (macOS)
  ```

## API Base URL
- Ensure the built app points to the deployed API:
  - Set `VITE_API_BASE` before building the web app.
  - Example: `VITE_API_BASE=https://YOUR_API_DOMAIN` then `npm run build`.

## Paystack Redirect
- Use the hosted web callback: `https://YOUR_CLIENT_DOMAIN/payment/result`.
- Mobile webview redirects to the same page in the embedded webview/browser.

## Notes
- For native payments later, integrate Paystack SDKs natively; current demo uses Standard (redirect).
- For AR/VR, WebXR scenes run inside the webview; for advanced features, move to a Unity project later.
