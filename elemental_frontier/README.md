# Elemental Frontier – Sharp Rendering & Effects Update

Keep these files together in the repository root:

- `index.html`
- `server.js`
- `package.json`
- `README.md`

For Render, use a Node Web Service with start command `npm start`.

## Rendering and visual updates

- Mobile canvas now uses the device pixel ratio, capped at 2x on low-end phones and 2.5x elsewhere. This removes the old 1x low-end rendering that made the game look soft or blurry.
- The mobile low-end frame pacing remains capped around 30 FPS to help control heat and lag.
- The canvas uses an opaque, desynchronized 2D context where supported to reduce compositing work.
- HUD backdrop blur was removed to lower GPU cost while retaining the same dark panel style.
- Tree positions are precomputed once instead of recalculating biome-distance checks every frame.
- Central lake ripples and coastal reflections now animate on mobile too, using simple line drawing rather than heavy blur effects.
- The player has a lightweight walk cycle, footstep sparkles, a pulsing elemental aura, and orbiting motes.
- Existing combat animations and effects remain in place.

## Save compatibility

The existing local save keys are unchanged: `elemental_frontier_save_v1` and `elemental_frontier_save_backup_v1`. Do not clear site data or browser storage. This update does not require a new save.


## Graphics settings
Open **Menu → Settings** during the game to switch Potato Mode.

- **Potato Mode ON:** caps rendering at about 30 FPS, keeps native sharpness (up to 2× device pixel ratio), limits particles/glow, and draws fewer world decorations.
- **Potato Mode OFF:** removes the game's 30 FPS render cap, allows the display's normal refresh rate, uses up to 2.5× device pixel ratio, and enables extra particles, glow, ambient lights, trees and decorations.

The preference is stored separately as `ef_potato_mode`; existing character saves are not modified. Lower-powered devices default to Potato Mode ON until the player chooses a setting.
