# Mobile test guide — Stargazer 0.1.2

1. Extract the ZIP. Upload the files at repository root (including new guidance.js); don't upload an enclosing directory. Commit to the same branch used for GitHub Pages. Back up current version first.
2. Open https://swapnilmandrupkar.github.io/sky-map/ in Chrome. Check the header says 0.1.2. If it shows the old version, close old tabs, reload; if needed clear site data (this removes preferences) or test in a fresh browser profile. Wait for GitHub Pages deployment to complete.
3. Tap Indian, Find me, type Jupiter/Guru/गुरु/Brihaspati; result should be Guru. Western should show Jupiter. Search सप्तर्षी and select Big Dipper/Saptarshi (not the whole Ursa Major constellation).
4. Select a target and allow motion/location permissions. Use Settings > Use my location if GPS unavailable; manually enter coordinates if required. Settings displays sensor/data status. Do not use an in-app browser if sensor permissions fail.
5. With a visible target selected, hold the phone with its rear camera facing the sky (digital sky view, not a live camera feed). Move left, right, up, down; check arrow responds and reverses when you overshoot. Watch angle and status. An aligned state means an estimated 3-degree alignment, not verified observation. Choose a different visible object if below the horizon.
6. Optional alignment: select a known visible star or Moon (Moon requires CDN); activate pointing, physically center the object, open Settings and tap Align with a known object while keeping the phone fixed. Close Settings via Sky. This applies approximate azimuth and altitude offsets for this session. Reset alignment before testing a different location. Never align on the Sun or look at it directly.
7. Check manual map drag, zoom, night mode, facts, stop Find, reload and sky preference. Rotate phone and report any direction mismatch. Check below-horizon target behavior and sensor permission denial.
8. Send screenshots or a short video and phone model/browser, target name, approximate time and description of discrepancy. Do not share exact home coordinates publicly.

Known: external astronomy/catalogue CDN required for Sun/Moon and full constellation list on first load. This release has not validated positions against Stellarium, hardware sensor accuracy, cache behavior or live GitHub deployment. Avoid simultaneous changes from another coding assistant until this release is merged/tested.

## Hybrid design checks
- Top bar fits on phone; both sky modes switch immediately.
- Find Me appears once in the dock; search and Settings close using × or Sky.
- Guidance remains near the bottom, target reticle stays in the map, controls shift above it.
- Check portrait, landscape, keyboard-open search, and readability at night.
- Compare visual density with v0.1.1. Report any clipped text, overlapping controls or inconsistent arrows.
