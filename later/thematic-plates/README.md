# Thematic plates (taken out of 1.0 on 26 December 2026, maybe for a later version)
Demonic, angelic, blossom, fire, water, thunder, galaxy: canvases that move. Last state before they were taken out, with the redesign the person asked for at 15:57 (thunder as a storm, water as a sea, angelic as radiance).
- `scenes.js` draws one moment of each plate, front and side. `moving.js` keeps them moving (one clock, only in sight, still with reduced motion or with the setting off).
- `plates.js` had the third group; `ui.js` had `Scene`, `Backdrop` and the canvas versions of `Plate` and `SidePlate`; `app/` holds the other files as they were (setting "Moving plates", recap picture, headers, guide, styles, widget).
- `widget/` holds the still pictures for the Android widget, made by `widgetart.mjs`. `moving-plates.gif` is the film the person saw. Tests: `moving.mjs`, `plates.mjs`.

These scripts still have the paths from before 27 December 2026: `/home/claude/gryf` is now `app/`, `/home/claude/tools` is `tests/` and `tools/`, `/home/claude/gymtracker/android` is `android/`.
