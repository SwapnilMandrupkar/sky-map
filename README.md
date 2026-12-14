# Stargazer v0.8.0 — Phase 7 Space & time

Web first, Android later. Built on v0.7.0 after Phase 9. All earlier astronomy modules and the three-destination navigation remain.

## Deploy
Back up your current repository. Extract the ZIP and copy its contents into the GitHub Pages source directory (not an extra folder). Commit and wait for Pages to publish. Open https://swapnilmandrupkar.github.io/sky-map/ in a full mobile browser. Check version 0.8.0. If the old cached version remains, reload or close and reopen tabs; export your personal backup before clearing site data: preferences and all local observations will be lost.

## Navigation
- **Sky:** switch Indian / Western, drag to explore, pinch to zoom, tap Point for motion sensors, tap Explore to exit sensors, or Find me to select a target. Stop Find retains Point. Layers opens Simple / Standard / Detailed presets and common independent toggles. Simple is the default on a fresh install; earlier saved layers are preserved as Custom. Select Simple once on an existing installation to declutter. Optional zoom buttons are under Settings > Display.
- **Tonight:** compact conditions summary and up to three recommendations. View all opens the full planner with Tonight / Now / Next hour and filters. Weather details opens forecast, twilight and location comparison. Next 7 nights opens a separate forecast list. Find now uses current live time, not the suggested future sample time.
- **Discover:** Indian astronomy landing page, individual Nakshatra / Rashi / pattern pages, Moon tracker, Panchang, learning, celestial object explorer, and facts. Planet, constellation/pattern and star shortcuts filter the object library. Group Find navigates to a reference star or Rashi sector midpoint.
- **Settings:** top-right controls on Sky and Discover. Expand Location, Sky appearance, Language & tradition, Motion sensors, Display, Weather, Data & offline, or About. Apply remains pinned, applies the current live preferences and returns to the originating page without resetting Point or Find. Set an actual observer location before using navigation or weather.

## My Universe (Discover)
- Favorites, manually confirmed sightings, optional observer coordinates, notes and one compressed photo per entry. Save from object details, or log from the journal. No automatic claims of observation from alignment.
- Passport tracks unique targets separately from repeated observations. Seven achievement criteria, collection progress, a configurable unique-object goal, and up to three unobserved targets sampled from Tonight.
- Saved locations can be applied to the live observer. Reports cover current month, year, or all time. Export/restore JSON backs up all Phase 9 data, not unrelated app settings. Restore replaces existing personal records only after confirmation.
- Foreground reminders are one-shot; quiet hours and enable/disable preferences apply. Visibility means altitude ≥15° with Sun ≤−12° at the confirmed observer location (not actual optical visibility). Scheduled reminders can be exported to a calendar using .ics. No web push, background scheduling, phase-4 events, or native Android notifications.
- Data is localStorage-only with a 2 million character serialized limit. Photos are JPEG thumbnails up to 800 pixels; do not use this as the sole copy of original images. Export periodically. No account, backend, new external service or photograph upload.

## Tests
Run `npm test` (Node, no dependencies). `python browser_test.py` and `python persistence_test.py` and `python universe_test.py` require Playwright and Chromium at `/usr/bin/chromium`. Tests use inlined scripts, simulated sensors and forecast responses; the storage test uses a fixture across fresh documents because browser navigation is blocked by the environment. See TEST_RESULTS.txt, MOBILE_TEST.md, PROJECT_STATUS.md and DATA_SOURCES.md. Actual physical sensors, GPS, live external APIs, service worker updates, and deployed site remain to be verified on real devices.

## Data and scientific caveats
No new astronomical datasets or external APIs added in Phase 3.5. Forecast is optional and explicitly requested, Open-Meteo receives rounded observer coordinates. All earlier calendar and observational estimates retain their documented limitations. Never use the app to aim at the Sun.

## Phase 7 — Space & time
- Sky clock icon or Discover → Space & time → Time travel. Enter a UTC date (1800–2050); View this sky, forward or rewind. Pause with the on-map pause button, Edit for controls, Live sky to return. Playback advances one selected step per half-second. Point and Find are disabled in simulation; leaving for Tonight or Discover restores live time. No historical sky is logged automatically.
- Solar system: all 8 planets and Sun, approximate JPL orbits, rotate by dragging, zoom, focus target, compressed/linear distance, date animation, mean diameter, orbital period, selected moon lists and schematic portraits. No real surface textures, actual lunar orbits or spacecraft flight.
- 3D star explorer: small selected nearby-star sample and Big Dipper (Saptarshi) with rounded distances. Drag to rotate.
- Cosmic Time Machine: approximate one-way light delay, emission era and distance for selected bodies/stars/Andromeda. Cosmic scale is an educational order-of-magnitude chart, not a 3D model of the whole universe.
- Sky Across the World: two observer coordinates, same or different UTC times; all-sky horizon snapshots without changing saved observer coordinates.
- Historical precision, star proper motion, eclipse reconstruction, Mars/Moon sky, full galaxy/exoplanet explorer and true 3D surface exploration remain pending. See DATA_SOURCES.md and MOBILE_TEST.md.
