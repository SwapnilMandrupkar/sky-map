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
