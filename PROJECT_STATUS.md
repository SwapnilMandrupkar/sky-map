# Stargazer 0.8.0 — Phase 7 core implementation / acceptance candidate

Built on v0.7.0. Three destinations retained; Time Travel clock in Sky, Space & time under Discover. No new backend.

- Time travel: actual sky render time, UTC 1800–2050, fixed/date offsets, forward/reverse animation and pause; Live sky reset. Real-world navigation/logging isolated from simulation. Indian overlays share the selected frame time.
- Rotatable 3D-projected solar system with all eight planets, sampled orbital ellipses, date animation, scale modes, focus, diameter and orbital period, selected moon lists and schematic portraits/rings.
- 3D sample of nearby stars and Saptarshi; cosmic light delay and cosmic scale chart; two-world-location/date sky comparison.
- Deferred: detailed moon orbits and surfaces, fly-through, non-Earth observer sky, full Milky Way/galaxy/exoplanet 3D, eclipse reconstruction, stellar proper motion, deep historical accuracy and shareable sky views.
- Existing numerical, browser, persistence and personal-data tests passed; Phase 7 browser workflow passed. Tests use local code, not deployed network data or actual phone sensors. Mobile acceptance remains pending.

# Stargazer 0.7.0 — Phase 9 / web acceptance candidate

Built from v0.6.1, before Phase 7 at the user's request. The three-tab Sky / Tonight / Discover structure and existing Settings Apply, Point and Find flows are retained.

- My Universe: local favorites, searchable/filterable journal with edit/delete, timestamps, optional coordinates, place, notes, compressed photo, saved locations and reports. Context actions on star, planet, constellation and Indian group details. Stable IDs distinguish Nakshatra groups, Rashi sectors and Western constellations; repeated logs of the same ID do not inflate collection counts.
- Passport: collection totals (7 planets, 88 constellations, 27 Nakshatras, Moon), star/pattern counts, seven badges, unique-object goal, recommendations of unobserved targets from Tonight. Collection availability depends on loaded catalogue; actual observations are self-reported.
- Reminders: scheduled and geometric dark-sky visibility reminders while the page is active; quiet hours; completion/removal; ICS export for scheduled entries. No background or push alerts. Phase 4 event/satellite-specific alerts, native Android, and live weather-dependent notifications remain pending.
- Data: versioned localStorage with bounded validated JSON, local photo compression, explicit replace confirmation on restore, export and deletion. No new external APIs. Not encrypted; no cross-device sync; browser data clearing deletes local records. Export before clearing data. Original photos should be backed up separately.
- Tests: inherited Node astronomy suite, Chromium Phase 1–3.5 regression tests, preference fixture and new personal data workflow tests pass. Physical sensors, actual browser-origin persistence, service worker migration, live forecast/CDN and mobile acceptance pending. Browser tests use inlined code and storage fixtures; do not imply deployed validation.
- Future Phase 9 refinements: custom observation lists, richer goals, shareable achievement cards/certificates, Messier/meteor/satellite collections once catalogues arrive, event/weather alerts and native notifications. Phase 7 next.

# Stargazer 0.6.1 — Phase 3.5 UI consolidation / acceptance candidate

- Three main destinations: Sky, Tonight, Discover. Search, Point/Explore and quick Layers remain on the sky map; Settings is accessed via a top-right icon. Full-page Indian astronomy, weather and object information replace stacked sheets. Search and quick Layers still use short bottom sheets. No astronomy features intentionally removed.
- Sky presets Simple, Standard, Detailed plus Custom after independent changes. New installations default to Simple; earlier saved layer preferences are kept as Custom. Presets vary magnitude cutoff, label budget and overlay selection. Selected objects are kept in view when geometrically visible. Optional zoom controls, gesture zoom, compact Find guidance, and synchronized quick/full settings.
- Tonight overview shows one conditions summary, up to three recommendations, direct Find now, View all, live/next-hour planner, separate weather and seven-night views. Forecast requests retain consent text and no-data behavior. Discover groups the Indian library, calendar, object library filters and facts.
- Settings groups and sticky Apply preserve the originating page and existing sky mode. No staged settings or cancel semantics. Existing storage keys reused. New service worker cache version includes consolidation.js.
- Test results: npm test passes inherited astronomy and planning suite; Chromium UI tests pass Phase 1–3 workflows and new layout, presets, grouped Settings and separate pages. Storage fixture verifies saving/restoring preferences and compatibility with previous stored settings. Actual browser-origin persistence and cache migration remain pending; sandbox blocked page navigation. No live sensor, CDN or forecast tests; physical phone acceptance required. Basic catalogue screenshots are sparse because external catalogues were blocked.
- No new Phase 4 features; Android remains deferred.

# Stargazer 0.4.0 — Phase 2 web acceptance candidate

Built on v0.2.1; web first, no Android work or paid services. Retains A+C+E UI, Settings Apply, Explore, Point, Find, bilingual search and existing astronomy engine.

- Indian library: 27 distinct Nakshatra group IDs, 12 distinct sidereal Rashi sector IDs, optional Abhijit, Saptarshi, Dhruva, Arundhati/Vasishtha, Mriga, Agastya. Reference stars follow IMD Rashtriya Panchang 2026–27; some traditional pattern memberships are representative subsets. Each library entry includes a reference, schematic, current geometric visibility, estimated dark-hours observation window, and Find Me action (reference star or sector midpoint). 69 selected coordinate records added/updated; fixed-star proper motion still not included.
- Independent reference-name, star-pattern, Nakshatra sector, Rashi sector, Indian star-name and Western-label overlays. Four label formats, persisted preference. Sector ticks illustrate longitude divisions along the ecliptic, not IAU boundaries or full-sphere constellation polygons. Current lunar Nakshatra is emphasized when sector overlay is enabled. Find guidance uses current real time, not a historical simulation time.
- Moon tracker: approximate geocentric illumination, current/previous/next Nakshatra and Rashi, estimated transitions, next Moonrise/set, ±72-hour calendar animation and Sun–Earth–Moon diagram.
- Educational Panchang: instant tithi, paksha, yoga, karana, civil weekday, approximate lunar month (Amanta/Purnimanta), rise/set, transition estimates and second observer coordinate comparison. Approximate Lahiri ayanamsa. Default display timezone IST; selectable display zones. No sunrise-based festival-date determination, kshaya-month rule or authoritative regional almanac. Calendar preview does not alter live sky time. Basic fallback uses documented low-precision solar/lunar elements; preferred AE branch not executed here. Core Phase 1 sky-map Sun/Moon rendering still requires Astronomy Engine.
- Learn: introductory history, astronomers, observatories, and scientific explanations. Full regional localization, audio pronunciation, exhaustive traditional illustrations/member stars, expanded cultural history and formal Panchang validation remain future refinements.
- Tests: see TEST_RESULTS.txt. Node syntax/smoke, 21 existing planetary reference tests, 72 new solar/lunar reference snapshots, rise/set fixtures, simulated Chromium UI and sensor regression (including 5 screen sizes for Phase 1). Phase 2 UI tested at 390×844. Physical phone, GPS, actual compass, installed PWA/service worker, full catalogue CDN and live Astronomy Engine require device/network testing.

# Stargazer 0.2.1 — Settings usability patch

- Added a pinned Apply button to close Settings and return to the current sky mode. Existing live-apply settings behavior is unchanged; no staged edits or cancellation semantics.
- Version and service-worker cache updated. No astronomy or sensor logic changes.
- Verified npm test, JS syntax, existing simulated sensor tests, settings toggle retention on reopen, Apply dismissal and visibility at all tested viewport sizes. Physical phone and live external data remain unverified.

# Stargazer 0.2.0 — Phase 1 implementation / web acceptance candidate

- Explicit independent Point mode and Explore control: live simulated star/constellation map follows rear-camera direction, no target required; reticle, status, permission denial/retry, stale-data fallback. Find uses the same orientation and stays independent of Stop Find. Automatic GPS attempt when no saved/confirmed location. Optional user-entered heading offset; known-object calibration supersedes offset in current session. No automatic magnetic declination model (device conventions vary).
- Retained A+C+E design, Indian/Western naming, bilingual Find, live guidance, settings, facts, zoom, night mode and PWA. Below-horizon objects hidden by default on new installs; previously saved setting respected. Horizon clipping and selected constellation highlighting, labels avoid top controls. Avoid full canvas resize per sensor event and reuse coordinate vectors within each one-second calculation frame.
- Astronomy coordinate-frame correction: J2000 to geometric horizontal transform via Astronomy Engine when available; mean precession for approximate fallback. Dynamic planetary magnitude via library where supported. Expanded magnitude-6 star catalogue loader with validation, de-duplication against built-in stars, HIP identifiers and names, status and fallback. External data not bundled.
- Verified: `npm test` original smoke/direction/naming + synthetic catalogue fixtures + 21 independent planetary reference cases, maximum angular difference 0.076401°; all JS syntax checks. Chromium local/inlined mobile viewport browser test with dispatched simulated sensor events: independent Point, movement, Explore stops tracking, Find, overshoot, alignment, Stop Find retains Point, permission denial, UI layouts 390/320px portrait, landscape, tablet, desktop; no page errors.
- Not verified: actual mobile compass, iOS sensor permission behavior, GPS, manual calibration accuracy, live Astronomy Engine/CDN data, full star catalogue performance, external catalogue naming, installed PWA/cache updates or GitHub deployment. Container DNS prevented CDN download. Sun/Moon remain dependent on Astronomy Engine. Fixed-star proper motion not included. No actual camera feed/AR; Point is a sensor-controlled simulated chart. This is a test release, not a certified production-ready release.

## Earlier releases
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

## v0.6.0 — Phase 3 web acceptance build
New Tonight dock, Tonight/Now/Next hour/Weather/Objects tabs, ranked geometric observing candidates, filters, best sampled viewing time/direction, live Find links, object details, geometric rise/set and nearby stars; weather forecast fetch, score, 7-night planner, twilight and two-location comparison. Offline solar/lunar fallback integrated into live map. Existing A+C+E layout, Settings Apply, Point Mode and Phase 2 preserved. Versioned service worker updated and excludes weather requests from caching.
Known gaps: actual weather API/CDN, device motion, deployed PWA and physical observations not validated. Forecast uses explicit user action and rounded location; score is heuristic and manual Bortle optional. No independent light pollution/seeing/transparency/terrain dataset. No satellite/rare event recommendations until Phase 4. Object encyclopedia is basic, not exhaustive. User mobile acceptance pending.

## v0.9.0 — Phases 5, 6 and 10: core implementation delivered for acceptance
Base: v0.8.0. Navigation unchanged. Implemented: discovery ranking and filters; optional local balcony profiles and obstruction line; on-device bright-point detection, assisted two-anchor matching and annotated export; direction/time mystery shortlist; starter deep-sky catalogue, aliases and custom JSON import; geometry/Find, list and journal integration; optical profiles and field overlay; photography estimates and planning. All existing automated test suites passed, as did new advanced browser tests. Not production-complete: no automatic terrain/light-pollution data, fully calibrated visibility, blind plate solving, automatic camera alignment, image/video moving-object recognition, actual moving satellite/aircraft identification, full catalogues, spectral surveys, telescope control, or image stacking. No live external service or physical mobile validation. User acceptance required before stable release.

## v0.10.0 — Phase 4 core implementation

Phase 4 delivered: offline event catalogue (1,345 entries, 2025–2035), event calendar / filters / details, 15 meteor shower viewing guides with custom local-time interval, radiant target and counter, rule-based rare radar, optional local solar / sampled lunar visibility, event simulation and reminders, individual orbital-data fetch/import and satellite prediction + live target integration, cached-orbit Mystery comparison, Passport counts, .ics export. Three navigation destinations preserved. Regression and new synthetic browser tests passed. Real CelesTrak/SGP4 and Astronomy Engine local eclipse path blocked by development environment; physical mobile test pending. This is a core web implementation, not a completed full backlog or an independent satellite verification. Next planned web phase: Phase 8, then Phase 11. Refer to FEATURE_BACKLOG.md and MOBILE_TEST.md for gaps and acceptance.

## Phase 8 selected scope — v0.11.0
- 8.1 guided journeys: core live route planning, filters, pause/resume, explicit confirmation and optional sighting logging delivered.
- 8.2 voice guidance: opt-in browser speech, translated directional phrases, English narration, throttling delivered; audible device testing pending.
- 8.3 Kids Mode: Little Astronaut hub, planet facts, Indian sky learning and games delivered.
- 8.4 games: interactive Saptarshi trace, planet guessing, Moon-phase order, live treasure hunt delivered.
- 8.9 Teach Me Sky Reading (Indian Sky): 12 lessons, schematic chart walkthrough, real-time guidance, projected star-hopping route, progressive no-arrow challenge, hints, memory cues, local progress shown in Passport delivered. Initial curriculum only; not all proposed lessons or historical research completed.
- 8.5–8.8 standalone quiz, AI assistant, Science Lab, daily missions deferred by user.
- Regression and new simulated browser tests pass; actual mobile sensors, speech output, external catalogue/weather/satellite data and real-sky acceptance pending. Web first; Android later. Phase 11 and outstanding refinements remain.

## v0.11.1 — Clean startup hotfix
- Always starts in Simple sky by default, even with legacy Detailed/Custom preferences. Previous saved layer view remains restorable; opt-in to remember it at startup in Settings → Sky appearance.
- Custom overlay choices no longer implicitly enable maximum star density. All presets have viewport-dependent label caps, collision padding and duplicate suppression. Raw catalogue identifiers are hidden unless selected or explicitly enabled at close zoom with more star names.
- Simple sky shows bright stars, major built-in patterns, selected targets and familiar Indian names. All data remains searchable; the existing guidance and learning workflows are unchanged.
- Tested with simulated mobile viewport, 4500 synthetic catalogue records, legacy storage, and existing astronomy and learning/browser regression suites. Live CDN data, deployed caching and physical motion sensors remain unverified.

## v0.12.0
Feature 7 (encyclopedia) expanded for supported catalogue entries; six curated in-app photographs and external references, not exhaustive offline scientific data. Feature 8 (naked-eye simulation) delivers optional heuristic point-source filtering, no automatic sky darkness or measured cloud mask. Clean startup and personal records unchanged. Physical mobile and external image loading pending.

## v0.12.0 – selected advanced enhancements
Implemented in existing web shell; clean startup and three main tabs retained. 50 sky-reading lessons; 110 Messier entries; opt-in camera AR prototype; educational planet journey and moon orbit model; ISS advance reminders and foreground notification option; manual Starlink group planner; selected professional reference targets, angular separation, local mean/max frame blending. Device acceptance pending. See FEATURE_BACKLOG and MOBILE_TEST for limitations. This is not production completion of the advanced modules.
