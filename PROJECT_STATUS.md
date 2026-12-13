# Stargazer 0.1.2 — Phase 1B hybrid UI web release

Combines design A (immersive map), C (dismissible bottom sheets), E (compact icon dock). Reuses v0.1.1 architecture and guidance. Default palette: midnight navy with mint accent. No Android changes.

- Compact top bar with Indian/Western switch, single Find Me dock entry, floating pointing and zoom controls, bottom guidance card, closeable search/settings/object panels, grouped settings, responsive landscape and desktop layout.
- Smaller star symbols and labels, muted constellation colors, and label exclusion near floating controls and guidance. Guidance mathematics unchanged. Cache version bumped.
- Tested: npm test; JS syntax checks; Chromium inlined local code at 390x844, 320x568, 844x390, 768x1024, 1280x720; mode switch, bilingual search, simulated direction reversal, Stop Find, settings and facts, horizontal overflow checks. No browser page errors. External network blocked intentionally for deterministic offline-style UI test; no real sensor or GPS, CDN, installed PWA or deployment test.
- Pending: actual mobile testing; astronomical coordinate frame validation; expanded catalogues; hardware sensor accuracy and magnetic declination; live CDN/cache; camera AR. Indian names fall back to Western for unmapped objects.

## Previous release
# Stargazer 0.1.1 — Phase 1A web test release

Based on the uploaded 0.1.0 source. Web first, Android later. No new paid services or framework changes.

- Implemented: main screen Indian/Western switch, remembered preference, canonical target IDs, bilingual search, Indian planet aliases, separate Big Dipper/Saptarshi target, automatic pointing attempt when selecting a target, directional/diagonal arrows and overshoot, turn-around handling, 3-degree estimated alignment, sensor permission/staleness handling, screen-roll math, manual fallback, location precision and confirmation, session-only alignment calibration, label exclusion near guidance panel, cache version update.
- Retained: manual navigation, zoom, facts, details, settings, local catalog, optional external astronomical libraries and PWA.
- Tested: npm test (smoke + 17 mathematical/naming assertions); node --check for all JS; Chromium mobile viewport with inlined app and simulated sensor events, stub storage, and no external library. Verified search aliases, mode switch, overshooting and alignment, stop control. No actual GPS or phone sensor verification. Normal URL navigation blocked by environment; service worker, external CDN and true persistence across reload not tested in browser.
- Pending: independent astronomy reference checks and coordinate frame corrections; expanded and validated catalogue; physical sensor accuracy, magnetic declination correction, browser/landscape compatibility, live CDN and offline cache, calibration accuracy across different directions. Indian names fall back to Western where no reliable mapping is supplied; Rashi labels are not equivalent to IAU boundaries. Existing approximate planet fallback does not include Sun/Moon. No camera AR or Android release yet.
