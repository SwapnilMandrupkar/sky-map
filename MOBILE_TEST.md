# v0.8.0 — Phase 7 mobile acceptance

1. Deploy, confirm version 0.8.0; backup My Universe before clearing site storage.
2. Sky → clock icon → set UTC date → View this sky; verify map changes. Switch sky culture/layers while simulated.
3. Edit → Play forward / Rewind; pause and check date. Return to Live sky; Point and Find work again.
4. Verify switching to Tonight/Discover restores real time. Ensure personal logs/reminders are unaffected.
5. Discover → Space & time → 3D Solar System; rotate, zoom, linear/compressed, change date, animate/pause, focus Saturn, scroll to portrait/moons.
6. 3D star explorer → Big Dipper; rotate and change selected star.
7. Cosmic Time Machine → Moon (~1.3 s) and Sirius (~8.6 yr).
8. Sky Across the World → choose two cities or manual coordinates; same or different UTC dates. Verify saved observer location is unchanged.
9. Cosmic scale and navigation: check no new dock button; back returns to Space & time.
10. Verify earlier Point Mode, Find, Indian astronomy, Tonight, settings Apply and My Universe data.

Physical mobile sensors, real browser persistence and network CDN/forecast/service-worker behavior remain unverified.

# v0.7.0 Phase 9 mobile acceptance checklist

- Verify 0.7.0 in the header and Sky / Tonight / Discover remain the only bottom navigation tabs.
- Discover > My Universe; log Jupiter using either name; add notes, date, optional place/coordinates and photo. Edit, search, filter and delete a test entry.
- Log the same object twice; Passport unique count must increase only once. Check Moon/planet/Nakshatra collections and first-light badge; change goal.
- Open an object detail from Sky or Discover; toggle Favorite and verify it appears in My Universe. Switch Indian/Western names and check favorite remains the same target. Try Find now.
- Save a known location and apply it; verify observer coordinates. Restore your actual location afterward.
- Schedule a reminder a few minutes ahead; disable quiet hours for this test (equal start/end). Keep the app visible. Verify alert, dismiss and export .ics. Test visibility alert using a known above-horizon object during darkness. No background alerts expected.
- Reports: switch month/year/all. Export JSON; restore a copy with explicit replacement confirmation; reject an invalid backup. Reopen browser and confirm personal records remain.
- Test actual Point and Find with phone; verify Settings Apply, Sky presets, Tonight forecast, Indian Astronomy and Panchang.
- Export backup before clearing site storage or uninstalling PWA. Data is not synchronized to other devices.

Earlier regression checklist follows.

# v0.6.1 — Phase 3.5 mobile acceptance checklist

Use a full HTTPS mobile browser. Confirm version 0.6.1 before testing. Old checklist entries below describe earlier layouts; follow these updated navigation paths instead.

- Main dock has exactly Sky, Tonight, Discover. Find me, Point and Layers are on Sky. Toggle Indian/Western and verify the same map positions.
- Layers > Simple > Done: fewer stars/labels and no Rashi or Nakshatra sectors by default. Standard and Detailed progressively show more. Individually change a layer to enter Custom. Reopen Settings > Sky appearance and check matching values. Close and reopen the app to verify persistence. Existing installations keep earlier preferences until selecting a preset.
- Verify pinch zoom; Settings > Display > Show zoom buttons enables +/−. Point follows movement without a search; Explore stops tracking. Find Jupiter/Guru and follow arrows. Stop Find retains Point; test permission denial and Explore fallback.
- Tonight shows at most three recommendations. View all exposes the planner, filters, Now and Next hour. Tap a recommendation for details or Find now. Load forecast only after setting location. Weather details contains hourly forecast, twilight, manual Bortle and comparison. Next 7 nights opens its own view. Offline failure must not disable astronomical recommendations.
- Discover > Indian astronomy > Nakshatras / Rashis / Traditional patterns / Moon tracker / Panchang / Learn. Each has a separate screen. Check back navigation, search, Find, Moon animation and Panchang comparison. Verify Planet / Stars / Constellations shortcuts and facts.
- Settings categories collapse by default. Expand Location, Sky appearance, Language, Motion sensors, Display, Weather and Data as needed. Apply closes and keeps changes. Open Settings from Discover and verify return to Discover. Confirm Apply is visible at small portrait and landscape sizes.
- Recheck actual mobile GPS, compass calibration, external catalogue status and cache update. No direct Sun observation. Note any visual issues with screenshots and the device/browser model.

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
