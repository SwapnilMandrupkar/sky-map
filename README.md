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

## v0.9.0 — Phases 5, 6 and 10 (core web preview)
The current web release builds on v0.8.0. Open Discover → Observe & identify for Sky discovery, My Balcony Sky, Identify a photo and Mystery object. Open Discover → Professional astronomy for deep sky, equipment, observing lists and astrophotography. Existing navigation stays Sky / Tonight / Discover. `advanced.js` contains pure helpers and data; `advanced-ui.js` adds pages, optional overlays and integrations.

- Horizon profile: eight true-north obstruction angles interpolated between directions; horizontal sector and elevation range. A profile applies only within 0.01° latitude/longitude of its saved location. Save & activate sets observer location. Deactivate before observing elsewhere. The dashed line marks sampled minimum obstruction elevations inside the sector. It does not model terrain, buildings automatically or guarantee visibility.
- Discovery: choose now or next sampled dark/twilight window; optional new/optics/naked-eye filters and active balcony profile; heuristic ranking uses elevation, approximate magnitude, previously logged objects and any available weather score. Tap a name for details or Find now for live pointing (not the predicted time).
- Photo: choose a JPEG/PNG/photo from a supported camera picker. Image is decoded and resized locally to at most 900 px per side; bright peak detection is not a star classifier. Tap two well-separated known stars; select their catalogue names and Match stars. Pinhole orientation + approximate field fit and independent candidate positions are computed locally. Incorrect anchors, cropped or mirrored photos, distortion, noise and sparse catalogues can produce false matches. No calibrated confidence or blind all-sky solving; download annotation only after inspecting candidates. No uploads or automatic observation logging.
- Mystery: user-entered UTC time, azimuth, elevation, uncertainty, motion and blinking. The app ranks nearby bright stars/planets/Moon and gives general movement explanations. No aircraft, TLE or meteor tracking; no specific moving-object ID.
- Professional: 112 built-in targets (110 Messier entries, many NGC aliases, plus NGC 7000 and IC 434). Search, details, live Find, optional sparse deep-sky markers, nearby bright-star reference, list and journal actions. Up to 500 validated custom entries may be imported locally in JSON v1 format. The first 100 entries plus the active target may appear as markers; full NGC/IC/Messier catalogues are not bundled. Search list and target names still work beyond marker limit.
- Custom catalogue sample structure: `{ "version": 1, "objects": [{ "id": "Example1", "name": "Your target", "kind": "Galaxy", "ra": 120.0, "dec": -25.5, "magnitude": 9.0, "alias": "" }] }`. Example coordinates are fictional; replace with licensed data. RA and declination are J2000 degrees. Import rejects duplicate IDs and invalid coordinates; user-provided positions are not independently verified.
- Equipment: manual telescope or binocular profiles, Barlow factor, approximate true FOV, exit pupil, magnification, Dawes limit; optional central FOV overlay. No hardware movement or control. Never observe Sun through unfiltered optics.
- Astrophotography: approximate 500 rule, one-pixel trail estimate, image scale and horizontal FOV using crop factor; dark-window target planning. No automatic exposure or alignment, stacking or noise reduction.
- Observation lists export/import JSON, not interoperable OAL format. Personal notes remain in My Universe. Advanced settings stored separately in `stargazer.advanced.v1`; existing My Universe backup does not include advanced profiles/custom catalogues/equipment. Save important original data separately. No paid backend or API keys.
- Test commands: `npm test`, `python browser_test.py`, `python persistence_test.py`, `python universe_test.py`, `python exploration_test.py`, `python advanced_test.py` (Python Playwright and Chromium required). Tests inline assets, mock storage/network and simulated sensor readings; live HTTPS/mobile testing is outstanding.

## v0.10.0 — Phase 4: Sky events

Open **Tonight → Sky events**, or **Discover → Sky events**. The three main destinations are unchanged. Replace all deployable files together on GitHub Pages; the service worker uses a new cache version.

- Offline calculated event catalogue: 1,345 entries, UTC years 2025–2035. Includes principal Moon phases, equinoxes/solstices, eclipses, oppositions, Mercury/Venus greatest elongations, selected geocentric close approaches, and estimated annual meteor peaks.
- 15 meteor showers, local device-time date and optional custom viewing interval, 15-minute radiant samples, dark-sky/moonlight/weather ranking, ideal geometric peak-rate reference, Find radiant, manual count sessions and export. Save only your own real observations. The radiant is not the recommended point to stare at.
- Rare Event Radar flags total/annular/hybrid eclipses and planet-planet approaches under 0.5°. This is a rule-based selection, not a statistical rarity model or local visibility guarantee.
- Solar eclipse local circumstances are optional and require the existing Astronomy Engine library. No solar pointing action is offered. Lunar eclipse horizon checks use sampled approximate Moon altitude. Global time does not establish local visibility.
- Individual satellite pass prediction uses satellite.js 6.0.1 (lazy-loaded) and CelesTrak OMM JSON on demand. Presets ISS, Tiangong/Tianhe and Hubble; custom exact name or NORAD ID for e.g. Starlink or Indian satellites. Manual OMM/TLE import is available. No entire constellation download. At most 20 saved records, two-hour request cooldown, 7-day epoch guard, 48-hour prediction with 30-second samples above 10°. Sunlight is a simplified cylindrical Earth-shadow test. No satellite magnitude prediction, no exact rise/set contact solver, and real visibility is not guaranteed.
- Satellite current target guidance, candidate comparison against saved orbital records in Mystery object, manual satellite sighting log, meteor counts in Universe Passport, .ics event/pass export and local reminders while app is open.
- Calendar and meteor estimates are offline; first satellite propagation requires the external library. External orbital data, local eclipse library, physical sensors and service-worker behavior require live deployment testing. The browser tests use a synthetic satellite adapter, not SGP4 validation.

Run `npm test`, then `python browser_test.py`, `python persistence_test.py`, `python universe_test.py`, `python exploration_test.py`, `python advanced_test.py`, `python events_test.py` with Playwright Chromium installed. `generate_events.py` is an optional development-only catalogue generator using numpy/scipy/pyswisseph; no Python or Swiss Ephemeris runtime is needed by GitHub Pages. See DATA_SOURCES.md for assumptions. The personal observation backup does not include separately stored meteor sessions or orbital records; export sessions separately.

## v0.11.0 — Phase 8 selected learning modules

Open Discover → **Teach Me Sky Reading** (Indian sky) or **Guided journeys & kids**. There are 12 introductory routes. Chart practice works offline in daylight. Live guidance temporarily selects Indian sky for sky-reading lessons, restores the previous Western preference when leaving, uses the existing real-time Point/Find orientation engine, shows a dashed route projected from celestial coordinates, and advances only after an explicit confirmation. A challenge hides labels, arrows and route until Hint is selected. Use the compact Remember this disclosure for each step. No learning completion counts as an astronomical sighting; optional explicit journal logging is available after a session. Progress appears in Universe Passport and is stored in `stargazer.learning.v1`, separate from the existing My Universe backup.

Live sessions require confirmed observer coordinates, Sun below −6°, an above-horizon target and fresh absolute orientation. Device sensor accuracy remains unverified; close pairs such as Mizar/Alcor cannot be resolved by phone pointing. Check the actual sky before confirming. Chart practice is schematic, not current sky. Guides are modern star-hopping techniques with Indian names, not a claim of historical Indian invention. Never look directly at the Sun. Move the phone while stationary; children should observe with an adult.

Guided tours: 5/15/30/60 minutes, mixed/planet/Indian/Western/star/deep-sky filters, optional balcony and new-object filters, geometrical visibility and current forecast summary, pause/resume in the current session. Voice is opt-in using browser speech synthesis; English narration, English/Hindi/Marathi directional phrases; installed voice availability varies. Kids hub includes planet facts, connect Saptarshi, planet guessing, lunar sequence and a real-sky treasure hunt. No paid services or new top-level navigation.

Deferred: custom/shareable tours, voice recognition, full regional-language narration, meteor-specific tours, broader historical Indian sky-reading curriculum, alternative-route generator, Time Travel integrated lesson playback, learning-progress backup/sync, and more games. Standalone quiz engine, AI assistant, Science Lab and daily missions excluded by user choice. Physical device acceptance and audible speech testing remain necessary.

### v0.11.1 — Clean first view
Simple starts by default every session. Choose Layers for Standard/Detailed or restore the last saved view. Settings → Sky appearance → Remember last sky view on startup opts back into persistence. The catalogue-ID toggle requires close zoom, a non-Simple detail level, and More star names. My Universe and other data are not reset.

## v0.12.0 — Encyclopedia and naked-eye estimate
- Discover → Explore by topic → Object library: select any supported object and scroll to Know this object. Six credited inline NASA photos load only on request; other supported entries link to original galleries and SIMBAD. No invented or missing physical measurements.
- Layers → Realistic naked-eye view → Estimate visible stars. Select a manually estimated Bortle class; recent local forecast is optional. The view is opt-in per session, and a badge returns to the controls. Selected Find and lesson targets remain accessible.
- English, Indian naming and existing voice guidance remain unchanged. Full interface translation is deferred.

## v0.12.0
- Layers → Live camera AR (experimental) → Start rear camera. Requires HTTPS, confirmed location, darkness and live orientation. Stop closes the camera tracks. Approximate FOV presets, no precise optical registration.
- Discover → Teach Me Sky Reading: 50 lessons, searchable, live-ready filter.
- Discover → Professional astronomy: 110 Messier objects + 2 selected NGC/IC, double/variable star references, angular measurement, image stacking and star trails.
- Discover → Space & time → 3D Solar System → Planetary journey: illustrative Earth-to-planet route and circular moon orbit lab.
- Tonight → Sky events → Satellite passes: choose ISS, fetch/import fresh elements, predict, alert before pass, or export calendar. Opt-in notifications only while app active. Starlink group passes accepts a manually downloaded recent OMM deployment subset.
