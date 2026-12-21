# Elemental Frontier – Mobile Movement Fix

This is a complete deployable project. Keep these files together in the repository root:

- `index.html`
- `server.js`
- `package.json`
- `README.md`

For Render, use a Node Web Service with start command `npm start`.

## Fixes in this update

- **Player invisible / game frozen on some phones:** older Android browsers lack `CanvasRenderingContext2D.roundRect`. Drawing the player threw an error that killed the render loop, so the screen froze with no player or minimap. Added a polyfill, and the render loop now survives a bad frame instead of stopping.
- Mobile HUD no longer clips HP/XP numbers or collides with the top-right buttons on narrow screens or with large system font sizes; toast messages sit below the HUD.

- Movement now accounts for longer frame delays on slower phones instead of discarding almost all elapsed time.
- Combat and particle simulation still use a bounded frame step to prevent large physics jumps.
- The canvas renderer starts only when the adventure starts, and stops when returning to the title screen or when the page is hidden.
- Returning from another app or browser tab clears stale touch input, recalibrates the canvas, and restarts the game loops once.
- The joystick keeps pointer capture where supported and safely falls back if capture is unavailable.

## Save compatibility

The existing local save keys are unchanged: `elemental_frontier_save_v1` and `elemental_frontier_save_backup_v1`. Do not clear site data or browser storage. This update does not require a new save.
