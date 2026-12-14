# Phase 1 backlog
| Feature | Status |
|---|---|
| Main screen sky selection | Implemented, mobile verification pending |
| Indian names and aliases | Initial set implemented; mapping audit pending |
| Find and pointing flow | Implemented; hardware verification pending |
| Direction changes and behind-target handling | Simulated tests passed |
| Alignment calibration | Session offset implemented; hardware verification pending |
| Astronomy accuracy | Pending independent reference comparison and frame correction |
| Larger star catalogue | Pending |
| Sensor reliability | Permission, staleness, roll handling implemented; device tests pending |
| Visual experience | Initial refinement implemented |
| Mobile web testing | Simulated Chromium passed; real device pending |
| Later modules | Tonight, meteor showers, events, Discovery Engine, Time Travel; Android after web |

- Phase 1B v0.1.2: A+C+E hybrid UI implemented; device feedback pending. No new astronomy data or Android features.

## v0.2.0
- UI-POINT: standalone Explore / Point switch, reticle, status and sensor retry — implemented; simulated browser test passed; real device pending.
- SKY-FRAME: J2000 frame correction, approximate precession fallback — implemented; planetary reference checks passed (21 cases), live library and fixed-star validation pending.
- SKY-CATALOG: optional magnitude-6 catalogue loading, HIP search, color, fallback — implemented; synthetic tests passed, live catalogue pending.
- AR-CAL: user-entered heading correction and session known-object calibration — implemented; physical testing pending.
- Phase 1 web acceptance: all planned code increments delivered; production acceptance pending real device + live data tests. Android deferred.

- UI-SET-APPLY (v0.2.1): pinned Apply / dismiss implemented; simulated browser verification passed, mobile acceptance pending.

## Phase 2 v0.4.0
| Module | Status |
|---|---|
| IND naming, four formats, independent overlays | Implemented; mobile acceptance pending |
| 27 reference stars / patterns / Find / details | Implemented for all 27; representative membership, not exhaustive; device validation pending |
| Optional Abhijit and 12 Rashi sectors | Implemented; sector targets separate from IAU constellations |
| Traditional patterns and Indian library | Implemented initial set; further traditional artwork/history pending |
| Moon tracker and educational simulation | Implemented; offline numeric reference tests passed |
| Panchang and location comparison | Educational instant-based calculations implemented; full regional/official calendar validation pending |
| Language | Label formats implemented; complete regional UI translation and pronunciation pending |
| Phase 1 regression | Simulated browser and Node tests passed; physical device pending |
| Android | Deferred until web complete |

## Phase 3 (v0.6.0)
- Delivered: TON-01–11 (top 10, current/next hour, sampled times/directions/elevation, naked-eye filter, difficulty, heuristic conditions, on-demand briefing); TON-13–15 via type filter; TON-17 live Find; TON-18 sampled opportunity count (not continuous duration).
- Delivered: WTH-02–03, WTH-06–10, WTH-15, WTH-17 (hourly and seven-night forecast, humidity/dew point, moonlight, twilight, comparison, best sampled window). Weather source mocked in tests. WTH-11–14,16,18–20 remain future (light pollution map, verified dark-sky destinations, terrain, alerts, Milky Way photography). Bortle value manual; seeing/transparency data not available.
- Delivered: ENC-01–03, ENC-05 for solar system only, ENC-09,12–15,19–22 (sampled observation time and nearby bright stars), ENC-25,27. Distance for planets (and Sun/Moon only if AE returns a value), other rich catalogue metadata/images not yet added. Phase 4 event and satellite integration remains pending.


## Phase 3.5 — v0.6.1
- UI-35-NAV: three-destination navigation and dedicated content pages — implemented.
- UI-35-SKY: simplified map controls, presets, label caps and optional zoom — implemented; phone testing pending.
- UI-35-IND: Discover hub, Indian landing and separate topics — implemented.
- UI-35-TON: compact conditions and top-three overview, full planner, separate forecast pages — implemented.
- UI-35-SET: categorized settings, synced quick layers, pinned Apply and return path — implemented.
- UI-35-REG: inherited astronomy tests and simulated browser tests passed. Storage fixture passed; live persistence, service worker, full catalogue and physical devices pending.

## Phase 9 — v0.7.0
- MYU-01–14,16: favorites, explicit observation logging and diary, timestamps, optional coordinates, notes, photo thumbnails, history, unique-object goal, statistics, monthly/yearly reports, JSON export, journal search and saved locations. MYU-15 custom observation lists pending.
- PAS-01–04,08–09,13: personal collection and progress, 7 achievement badges, observed-object deduplication, suggested unobserved targets. PAS-05–07 await relevant catalogues/events. PAS-10–12 richer levels, challenges and shareable certificates pending.
- NOT-10,13–16: foreground one-shot favorite/object visibility and scheduled reminders, quiet hours, enable toggle, .ics export. Event-specific, weather, satellite and background alerts deferred. No push notification infrastructure.
- SEC-05,09,10,11: local storage, clear/export/import, photo stays local. Actual deployed persistence and cache behavior pending.

## Phase 7 — delivered core / pending acceptance
| Feature | Status |
|---|---|
| Time travel, UTC date/time, forward, reverse, pause, live reset | Implemented |
| Simulated sky coordinates and Indian overlays | Implemented |
| Historical/future positions | Approximate 1800–2050, independent historical validation pending |
| Date/location comparison | Implemented |
| 3D solar system, orbit lines, scale modes, rotation, zoom, focus | Implemented |
| Planet data and schematic portraits, selected moon lists | Implemented |
| Nearby stars and Saptarshi 3D | Selected sample implemented |
| Cosmic Time Machine and distance scale | Implemented for selected objects |
| Detailed planetary/moon surfaces, orbiting moons, planetary fly-through, non-Earth sky | Pending |
| Full Milky Way, galaxies, exoplanets, nebula/black-hole explorer | Pending |
| Eclipse reconstruction, proper motion, precession visualization, spaceflight | Pending |
| Mobile acceptance | Pending |

## v0.9.0 core Phase 5 / 6 / 10 coverage
- DIS: current/next window discovery, bright stars, planets, patterns, deep sky, new targets, Surprise me, approximate weather/Bortle and elevation cues; deferred full seasonal/rare-event/alert engine and dedicated double-star ranking.
- BAL: multiple manual viewing profiles, true-north sector, elevation limits, eight obstruction heights, filtered discovery and guide warning; deferred automated camera/terrain obstruction mapping and background visibility alerts.
- VIS: geometric visibility + inherited forecast/sky score and Bortle heuristic; deferred calibrated naked-eye simulation, surface-brightness models, measured light pollution and seeing.
- IMG: local file/camera picker, candidate detection, two named anchors, estimated orientation/FOV, candidate labels, annotated PNG; deferred blind all-sky solving, EXIF, lens distortion, planet/constellation classification and real-photo verification.
- MYS: time/direction/uncertainty shortlist and general motion/blink heuristics; deferred aircraft/satellite datasets, specific ISS/Starlink/meteor IDs, video analysis and unidentified log.
- PRO/TEL: selected Messier/NGC/IC targets, custom JSON catalogue import, filters, coordinates, equipment profiles, approximate optics, optional FOV, nearby star references, observing list import/export; deferred comprehensive catalogues, variable/binary/pulsar/quasar datasets, multiwavelength survey, motorized telescope integration, equipment-specific calibrated recommendations and formal observation formats.
- PHO: basic camera/exposure calculators and target observation window; deferred camera-specific controls, foreground planner, star trails/Milky Way specialized tools, stacking, noise reduction and astrophotography gallery.

### Phase 4 core web release v0.10.0

Delivered: filtered offline event calendar (EVT-01–13 subset, EVT-17–24, historical coverage 2025–2035), meteor guide (MET-01/02/03/04/05/06/07/08/10/11/12/13/15/16/22, estimates not true rates), individual satellite lookup/import and tracking integration (SAT-01/02/03/04/05/06/07/08/12/13/20 with real service validation pending; Starlink and Indian satellites by specific ID/name), rule-based rare event radar (RAR-01/02/07/08 subset), reminders and calendar export. Cross-phase meteor session counts and satellite observation logging, Mystery object cached-orbit candidate comparison, event time simulation except solar eclipse.

Pending: authoritative year-specific meteor forecasts and radiant drift; calibrated local meteor rate; fireball/community reports, synthetic meteor animation, automatic background notifications; eclipse contact verification, event occultations/transits/comets; local rarity ranking and true recurrence estimates; full Starlink trains, satellite brightness, spacecraft launch schedules, satellite orbit animations, exact pass contacts, independent SGP4/real API validation and device sensor tests. Phase 8 and Phase 11 core web implementation remain pending; Android follows stable web.

## Phase 8 selected learning release (v0.11.0)
| Module | Delivered | Remaining |
|---|---|---|
| TR | Local visible-target tours, duration and type filters, balcony and unseen-object filter, live guidance, skip/pause/resume and explicit log action | Custom/shareable and meteor tours, saved session restore across reload |
| NAV voice | Browser speech synthesis, throttle, English/Hindi/Marathi direction phrases | Native/audio validation, full multilingual narration |
| KID | Kids hub, planet facts, adult-supervision guidance | Formal learning levels, more lessons, accessibility validation |
| Games | Connect Saptarshi, guess planets, lunar sequence and treasure hunt | Additional games, richer illustrated learning |
| TMS | 12 reference-star routes, chart/live/challenge modes, projected path, progress, hints, memory cues | Expanded traditional knowledge research, automatic alternatives, Time Travel lesson integration, backup/sync |
| 8.5–8.8 | Not selected | Standalone quiz, AI assistant, Science Lab, daily missions |

## v0.11.2 follow-up
- Encyclopedia: expand curated physical measurements, object-specific photographs, validated scientific references and full catalogue.
- Naked-eye: validate against actual observer reports, measured sky brightness, atmospheric extinction and directional cloud opacity; improved extended-object/planet photometry.
- Full Marathi/Hindi UI, lessons, encyclopedia and narration remains deferred.

## v0.12.0 follow-up (selected enhancement numbers)
- 2: experimental camera feed + estimated pinhole projection + motion tracking + permission/lifecycle handling. Real registration, camera intrinsics and physical sensor validation pending.
- 3: 50 lesson definitions with search and live-ready filter; chart/live/challenge engine reused. Full multilingual curriculum, historical research and per-route actual sky validation pending.
- 6: 110 Messier IDs bundled, plus two existing NGC/IC targets. Full other catalogues remain pending.
- 11: educational route animation from Earth to destination, moon orbit lab. Realistic textures, true flight trajectory, accurate moon ephemeris, planetary surface and observer-on-other-world simulations pending.
- 13: manually imported recent Starlink deployment group (2–60 records); candidate crossing grouping. Automatic launch group discovery and real train prediction/brightness validation pending.
- ISS: existing individual tracking + configurable advance reminders and opt-in system notification delivery while app is active; ICS for closed-app use. Reliable background alerts, live SGP4 validation pending.
- Professional: selected double/variable reference list and angular measurement, expanded Messier catalogue; no motor control or full NGC/IC/Gaia catalogues.
- Astrophotography: local 2–12 frame mean and maximum blends (already aligned images for mean), PNG export. RAW, automatic alignment, calibration, sophisticated noise reduction and large-image processing pending.
