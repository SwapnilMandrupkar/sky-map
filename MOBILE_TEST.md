# Additional v0.2.1 checks

- Open Settings; change a layer toggle; scroll to the bottom of the settings content. Apply should remain visible. Tap Apply: panel closes and the layer change remains active. Reopen and verify the value. Repeat in Point or Find Mode. Check portrait and landscape.
- Confirm header version 0.2.1.

# Stargazer 0.2.0 — mobile acceptance checklist

Use HTTPS GitHub Pages in a full mobile browser. Confirm the version number first. Enable location and motion/compass permissions when prompted. Hold phone away from metallic objects/magnetic cases. Never use the app to aim at the Sun.

| Test | Expected |
|---|---|
| Open app | A+C+E UI, version 0.2.0, Indian/Western and Explore/Point visible |
| Settings > Use my location | Coordinates update; if permission denied, manually enter your actual location |
| Point mode with no Find target | Status becomes Live sky, center reticle visible, no Find card |
| Turn north, east, south, west | Chart follows direction; stars and constellation lines move smoothly |
| Raise phone toward zenith | Chart moves upward; tilt phone sideways to test roll |
| Tap star in Point | Details open while tracking continues |
| Switch Indian/Western while pointing | Naming changes, physical pointing stays active |
| Tap Explore | Sensor updates stop; drag and pinch still work |
| Find Guru/Jupiter, or a visible bright star | Bilingual search selects same target and attempts Point |
| Move left/right/up/down and overshoot | Arrow responds/reverses; near target estimated alignment |
| Stop Find | Target clears; standalone Point stays on |
| Choose a below-horizon object | Warning, not misleading live guidance |
| Deny motion permission or use unsupported browser | Clear error and manual Explore fallback |
| Settings > Align known object | Select a visible star/planet (not Sun), center physically, then calibrate; reset to remove offset |
| Settings > Reload full star catalogue | With internet, count increases when available; offline fallback remains usable |
| Settings > show/hide below horizon | Stars and constellation lines below horizon hidden when disabled |
| Close and reopen | Preferences retained (including tradition, location, layers, heading correction) |
| Test landscape and zoom | No unusable controls or clipped screen layout |

Report device model, browser, app version, screenshots, and whether sensor status is live. Check alignment on multiple known objects, not only the calibration target. Actual compass accuracy depends on device and magnetic environment.

## Phase 2 acceptance (v0.4.0)
1. Confirm new Indian dock item and version. Test Point and Find as before; verify Settings Apply closes.
2. Indian → Nakshatras: count 27; open Krittika, check pattern and reference Alcyone; Find in sky. Verify live arrow reverses when overshooting.
3. Indian → Rashis: count 12; select Mesha; verify sector midpoint navigation, not constellation targeting.
4. Indian → Patterns: find Saptarshi, Dhruva, Arundhati/Vasishtha and Mriga. Toggle Abhijit in Settings.
5. Switch Indian/Western and all four label formats; verify both-name search and separate overlays. Nakshatra sectors should emphasize current lunar sector. Check legibility at different zoom levels.
6. Moon: compare current Nakshatra/Rashi and illumination with a trusted astronomical calendar; move slider and Play; Now returns to current instant. Live sky still uses real time.
7. Panchang: verify five limbs, estimated transitions, lunar month convention, next rises/sets. Expand options, compare two locations, change timezone. Check against a trusted reference; do not use for festival scheduling.
8. Test reload, permissions, GPS, live data status, actual compass, portrait/landscape, and offline. Record phone/browser, location, timestamp and screenshot for any issue.

## v0.6.0 — Phase 3 acceptance
1. Verify header 0.6.0; confirm GPS or manual observer location in Settings, Apply.
2. Open Tonight. Check Tonight / Now / Next hour tabs, local times and altitude/direction. Daytime may return no night candidates. Set target type to Naked eye, Moon & planets, Stars, Patterns.
3. Select Details; verify object information, geometric rise/set, highest sampled altitude and nearby stars. Find now starts real-time pointing (does not simulate the future time). Stop Find and return to Point Mode.
4. Weather → Load weather forecast. Check forecast source/freshness, clouds, visibility, humidity, dew point, seven observing nights and twilight. If unavailable, no invented score should appear; planner works offline. Try changing observer location; old forecast must not be reused at a different rounded location.
5. Change Bortle only if known; compare a candidate location by entering coordinates and explicitly requesting its forecast. Compare weather only, not actual sky darkness.
6. Recheck Indian/Western, all Indian screens, settings Apply, Point and Find Me, portrait and landscape. Test Sun/Moon with the external astronomy script blocked if practical (approximate fallback, Sun guidance remains disabled).
