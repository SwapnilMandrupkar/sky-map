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

## v0.9.0 combined preview — acceptance
1. Deploy full ZIP root to GitHub Pages; verify header 0.9.0; backup My Universe before clearing storage. Keep three navigation tabs. Verify Point, Find, Indian/Panchang, Tonight/weather, My Universe and time travel still work.
2. Discover → Observe & identify → My Balcony Sky. Create a profile with GPS or known coordinates, direction east (90°), span 90°, obstruction east 20°. Save and activate. Check Discover from this balcony, then ignore the profile in filters; compare outputs. Look for dashed obstruction boundary on sky. Deactivate before moving to another place. Confirm persistence after reload.
3. Sky discovery: use Now / Next dark window; test filters, Surprise me, object details and Find now. No result is reasonable in daylight. Confirm weather absence is explicit.
4. Identify a photo: upload a real sharp, uncropped JPEG of Orion, tap Betelgeuse and Rigel and choose matching names; match. Check labels against your photograph. Try wrong anchors/blank photo; do not treat uncertain labels as confirmed. Try camera picker and save annotated PNG. No photo upload expected.
5. Mystery: enter time UTC and true azimuth/elevation for a known bright object; compare candidate shortlist. Select steady motion and check that app explains uncertainty rather than naming a satellite. Try invalid inputs.
6. Discover → Professional astronomy → Deep-sky catalogue. Search M31, NGC 224, Orion Nebula, IC 434. Test filters and live Find; switch markers on/off. Check below-horizon behavior. Add to list and check My Universe contextual actions.
7. Import a licensed JSON file with a new ID and valid coordinates. Verify search and import persistence. Reject duplicate ID, invalid latitude/declination, empty magnitude if nonnumeric. Max 500 custom entries.
8. Equipment: enter 650 mm focal length, 130 mm aperture, 25 mm eyepiece, 50° apparent FOV, Barlow 1. Expect 26×, 5 mm exit pupil and 1.92° approximate true FOV. Save; enable optional FOV and zoom in. Deactivate overlay afterwards.
9. Astrophotography: 24 mm lens, crop 1, 4 µm pixels; expect ~20.8 s 500-rule and 34.38 arcsec/pixel. Select a different target and check planning. Estimates only; never point optics at Sun without proper solar filter.
10. Observation lists: create, remove, export and import; verify local persistence. Test portrait, landscape, settings Apply, return navigation. No native hardware or full blind photo recognition claimed.

## v0.10.0 — Phase 4 acceptance

1. Deploy complete ZIP, verify header v0.10.0. Confirm only Sky, Tonight, Discover tabs. Back up My Universe before clearing cache/storage.
2. Set real observer coordinates and timezone on phone. Tonight → Sky events; Discover → Sky events. Back returns to the appropriate destination.
3. Calendar → 2027 → Eclipses: five events including Feb 6 annular and Aug 2 total solar eclipses. Verify local circumstances are explicitly distinguished from global maximum. No Find Sun button. Do not use unfiltered optics for solar viewing.
4. Calendar filters and Rare Event Radar; open a close approach and view simulated sky, then return Live sky. Check that real Point/Find remain functional.
5. Meteor showers: choose Geminids, select observing date and expand custom window (e.g. 19:30–21:00). Check radiant elevation/direction, ideal rate warning, Moon/cloud availability. Find radiant (reference only), then stop Find. Count/undo/save actual session; export JSON; check Universe Passport sky event counts. Sessions stored separately from My Universe backup.
6. Save an upcoming event reminder; confirm My Universe → Reminders. Export .ics and verify correct time in personal calendar. Web reminders only while app is open; quiet hours still apply.
7. Satellite passes: set location, choose ISS and fetch recent CelesTrak data. Confirm ID, epoch, no stale estimates. Predict next 48 h; compare with a trusted independent pass service for your exact location/time. Actual visible pass requires illumination, darkness, suitable weather, brightness, clear horizon. If the network/CORS fails, import one recent OMM JSON or valid TLE from CelesTrak. Do not use historical elements for current passes. Requests are rate-limited per ID/name.
8. If fresh elements and SGP4 library are available, track current position, check guide changes while phone moves, and log a real sighting manually only if seen. Test Tiangong and an exact Starlink/Indian satellite ID or name. No full train prediction. Open Mystery object and compare saved satellite records.
9. Verify previous Point Mode, Indian astronomy, Panchang, Tonight forecast, My Universe, Time Travel, Discovery and professional tools. Test portrait/landscape. Check browser refresh, storage, service-worker update and offline calendar.

## v0.11.0 Phase 8 — device acceptance
1. Confirm v0.11.0. Open Discover → Teach Me Sky Reading. Explore all 12 lessons in chart practice, including Saptarshi → Dhruva and Mriga → Lubdhaka.
2. At night from a safe stationary position, confirm location. Choose a lesson marked available, start live guidance and allow sensors. Move phone left/right/up/down and past target; arrow reverses. Confirm only if actually seen. Repeat next star. Inspect dashed path and Remember this cue. Check current Indian names and prior culture restoration.
3. Start a no-arrow challenge; verify labels/route/arrows hidden. Try a wrong direction, Check alignment, then Hint. Hint-assisted completions are not counted as independent challenges. Skip must not complete the lesson. Pause and resume from Discover; switching main navigation pauses the session.
4. Try a lesson during daylight or with a below-horizon target. Confirm the app does not claim visual alignment. Deny motion permission; check Retry Point. On narrow and landscape screens confirm reticle is not covered.
5. Guided journeys: choose 5/15/30/60 minutes and type. Test balcony, unseen-only, unavailable weather and no visible candidates. Confirm only real sightings, optionally log them via the results page; practice progress must not inflate observation counts.
6. Voice: enable in Guided journeys & kids → Voice guidance. Test installed English/Hindi/Marathi voices, speed, left/right/up/down, throttling and stop/pause. Full narration English only. Some browsers may not support speech.
7. Little Astronaut: planet facts, Connect the Stars, Guess the Planet, Moon phase order and real-sky treasure hunt. Adult supervision for children outdoors.
8. Universe Passport: confirm learning progress separate from observations; reload and verify. My Universe backup does not include the separate learning record yet. Check old Phase 1–7/9/10 workflows.

## v0.11.1 clean startup checks
1. Update to v0.11.1 without clearing browser storage. Reopen the app. The default view should be Simple with few labels, no HIP identifiers, and no Rashi or Nakshatra sector overlays.
2. Open Layers → Detailed → Done. Confirm more detail is available. Reload; Simple should return by default. Layers → Restore last saved view restores the prior choice.
3. Settings → Sky appearance → Remember last sky view on startup → Apply; reload and confirm the selected view persists. Turn this option off to return to clean startup.
4. Search a faint HIP target; it remains searchable and can still be selected even when not normally displayed. Verify Find Me, Point and Teach Me Sky Reading arrows and routes.
5. Confirm your My Universe data remains intact. Do not clear browser storage unless backed up.

## v0.11.2 acceptance
1. Upgrade without clearing browser data; verify version and Simple default.
2. Layers → Realistic naked-eye view; enable, choose Bortle 2 then 9 at night. The number of visible points should reduce. Switch off and verify normal chart returns.
3. Verify that selected targets can still be found even if not naked-eye visible; live lessons, Point and Find should remain functional.
4. Discover → object library → Jupiter, Polaris, M42 (deep-sky category). Scroll to Know this object. Open Photographs & source, load image online; verify credit and offline fallback.
5. Test portrait and landscape; ensure the badge is not in the way. Check saved observations, favorites and preferences.

## v0.12.0 acceptance
1. Confirm 0.12.0; startup remains Simple, three main tabs. Preserve existing data; export backup before clearing site storage.
2. Set actual GPS and use Live sky after twilight. Layers → Live camera AR → Start rear camera. Grant permissions; verify feed, stars and arrows move with device orientation. Adjust field preset and align using a known star. Never aim at Sun. Exit camera, leave app and test permission denial; camera tracks should stop.
3. Discover → Teach Me Sky Reading; search winter hexagon, Rohini, Saptarshi. Check chart, live-ready filter, physical arrow progression and challenge. Some references will not be up together; chart remains available.
4. Professional astronomy → Deep-sky catalogue. Search M2, M77, M109, M110; use details and Find. Verify deep-sky markers remain opt-in.
5. Space & time → 3D Solar System → Planetary journey; select Jupiter, animate route, pause, animate moons. This is an educational model, not a spacecraft trajectory or accurate moon ephemeris.
6. Tonight → Sky events → Satellite passes → ISS. Fetch fresh elements, predict next 48 hours; compare with a trusted local pass predictor; track a visible pass. Enable device notifications and schedule a lead-time alert. Keep app active; test calendar import for closed-app reminders. Notification permission may be unsupported. Never assume optical visibility from geometry alone.
7. Starlink group passes: import a recent deployment subset of 2–60 OMM JSON records; verify stale records rejected and candidate groups compared to an independent tracker. No automatic full-fleet fetching.
8. Professional astronomy → Double & variable stars; check angular separation Merak–Dubhe (~5.4°). Image stacking & star trails: import 2–12 equal-size JPEG/PNG, mean for aligned frames, maximum for fixed camera trails. Download output.
9. Verify Point, Find Me, Settings Apply, My Universe and prior modules. Test actual mobile performance and privacy permissions.
