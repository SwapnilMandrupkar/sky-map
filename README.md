# Stargazer
Web sky map that installs as a PWA and can be wrapped for Android.

## Files
data.js (catalog, stories) · astro.js (positions) · render.js (drawing) · sensors.js (Point mode) · state.js, app.js (controls) · sw.js (offline)

## Web
Upload all files to the root of the GitHub Pages repository. Open in Chrome, then menu > Add to Home screen.
After an update, reload twice to see the new version.

## Android (needs Node.js and Android Studio on a computer)
    npm install @capacitor/core @capacitor/android
    npm install -D @capacitor/cli
    npm run www
    npx cap add android
    npx cap open android
After code changes: npm run www && npx cap sync

## Status
Done: module split, PWA files, Capacitor config, smoke test (npm test).
Pending: offline and install test on phone, Android build, location permission and sensor check in the Android app, position comparison with Stellarium.
Added: Sun, Moon (with phase), 88 constellations. Libraries load from jsDelivr and are cached for offline use.
Known limits: limited star catalog; new features not yet checked on a phone or against Stellarium.

## Phase 1A (0.1.2)
See MOBILE_TEST.md for deployment and test steps and PROJECT_STATUS.md for verified tests and limitations. Upload the complete ZIP contents, including guidance.js. Service worker cache version bumped to v6; verify the 0.1.2 header. The web version remains the priority.
