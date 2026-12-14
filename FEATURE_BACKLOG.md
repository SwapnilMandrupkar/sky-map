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
