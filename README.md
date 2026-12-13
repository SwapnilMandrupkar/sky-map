# Stargazer v0.6.0 — Phase 3 web acceptance release

Web first, Android later. Incremental release based on 0.4.0. A+C+E layout retained.

## Deploy
Back up your current repository. Extract the ZIP and copy its contents into the GitHub Pages source directory (not an extra folder). Commit, let Pages publish and open https://swapnilmandrupkar.github.io/sky-map/ in a full mobile browser. Check version 0.6.0. If old cached version remains, reload/close tabs; clear site data only as a last resort because preferences will be lost.

## Use
- Indian / Western: switch sky tradition. Settings → Indian label style for Latin, Devanagari, both or dual naming. Apply closes Settings.
- Explore / Point mode: manual navigation or live orientation. Find me: select a target, follow sensor arrows. Stop Find keeps Point active.
- Indian dock: Nakshatras, Rashis, Patterns, Moon, Panchang, Learn. Select a group and tap Find in sky. Group navigation targets the reference star; Rashi navigation targets the sector midpoint. These are distinct from IAU constellations.
- Settings: independent Indian layers and optional Abhijit. Use Nakshatra sectors to see the current lunar sector emphasized.
- Moon/Panchang: use Now or ±72-hour slider/Play. Expand Calendar & location options to change timezone and regional month convention or compare observer coordinates. Preview is separate from real-time sky pointing. Calendar and visibility are estimates, not official almanac or proof of visibility.

## Tests
`npm test` (Node, no dependencies). Optional `python browser_test.py` requires Playwright and Chromium at /usr/bin/chromium. Browser test inlines scripts and disables external network, simulates sensors. See TEST_RESULTS.txt, DATA_SOURCES.md, MOBILE_TEST.md, PROJECT_STATUS.md. Real devices, CDN, GPS, service worker and actual deployed site remain unverified.

## Phase 3
Tonight dock: Tonight, Now, Next hour, Weather, Objects. Set observer location first. Weather fetch is optional and explicitly triggered; Open-Meteo free non-commercial API, rounded coordinates. Forecast and visibility scores are estimates, not proof of visibility. See DATA_SOURCES.md. Use Find now for current live sky even when the suggested observation time is in the future. Phase 4 will add events and satellites.
