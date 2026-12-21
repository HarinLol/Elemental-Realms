# Elemental Frontier – Progression Update (v1.3.0)

Keep these files together in the repository root:

- `index.html`
- `server.js`
- `package.json`
- `README.md`

For Render, use a Node Web Service with start command `npm start`.

## Bosses and mini bosses

- **12 mini bosses** (gold ring, ★ label, 1.4x size): Slime King, Alpha Wildfang, Granite Colossus, Warlord Brute, Brightmare Wisp, Frostfang Alpha, Elder Sandwyrm, Tempest Roc, Tide Matriarch, Cinder Warbeast, Night Terror, Pyre Emberfox. Respawn 40s, bonus coins, 40% chance of a potion, extra element XP.
- **5 new bosses** with their own designs (red ring, ☠ label): Glacier Titan (Frostfall), Dune Pharaoh (Sunscar Dunes), Leviathan Kraken (Tideglass), Inferno Overlord (Ashen Reach) and the final Void Sovereign (12,000 HP, centre-south). Together with the 4 existing bosses there are 9. Respawn 90s, big bonus coins, 2 potions, 6 element XP.
- **Enrage:** at 50% HP any mini boss or boss attacks about 60% faster and hits 35% harder, with a warning toast and a red health bar.
- Bosses have a larger aggro and attack range, and a health bar appears at the top of the screen when one is within range.
- Map: bosses and mini bosses show on the minimap and the Frontier Map (⭐ / ☠️). New **Boss Hunter** quest (defeat 3, reward 600 coins + 2 potions).
- Multiplayer: the server has the same monsters, tiers, respawn times and loot.

## Epic boss fights

- **Dash** (Shift, or the new DASH button on phones, 1.3s cooldown): a quick burst of speed with a moment of invulnerability. Use it to dodge boss attacks.
- **Boss intro:** letterbox bars, screen shake and a name banner with the boss's title when you get close.
- **Ground slams:** bosses and mini bosses mark danger zones on the ground that detonate after about a second. Leave the circle to avoid the damage.
- **Three phases for bosses** (marked on the boss health bar at 66% and 33%): Phase I slams, Phase II adds more slams and a projectile fan, Final Form adds three slams and rings of projectiles. Each shift triggers a banner, a shockwave nova on the boss and a ring of projectiles. Mini bosses fire a projectile fan once enraged.
- Hits feel heavier: screen flash when you are hurt, damage numbers on you, and a short hit-stop when you strike a boss and when one dies.
- **Victory finale:** BOSS DEFEATED banner, gold rings and bursts, bonus loot. Hazards and projectiles vanish when the boss dies.
- All of this runs on your device, so it works offline and online.

## Bosses and mini bosses

- **Flickering/disappearing player, minimap and icons on phones:** caused by the `desynchronized` canvas option showing frames before they finished drawing. Removed.
- **Phone menus cut off:** the Game Menu was taller than the visible screen so "Resume game" was hidden. Menus now use the true visible height, the menu buttons are two columns, and the action buttons stay pinned at the bottom.

- Chat and name fields: Space and letter keys (Q/E/WASD) no longer trigger game actions while typing, so you can type spaces in chat and when renaming. Game hotkeys are also ignored while a menu is open; Esc closes menus.
- Exit to title then "Enter the frontier" no longer starts a new game and wipes your save when the page opened with no save. The title screen now refreshes after exiting.
- Treasure chests stay opened across reloads (stored as `openedChests` in the save) and reset correctly when starting a new adventure.
- The "V2 unlocked!" toast no longer repeats on every kill or chest while at Element Lv. 50 (same for the other evolution toasts).
- Skill: a miss ("No monsters close enough") no longer burns the 5-second cooldown, and the SKILL button re-enables when the cooldown ends instead of staying greyed out.
- Multiplayer: remote players' attack and cast animations are no longer wiped by the periodic position update; element/outfit/name changes now sync to others, with no false "joined the frontier" toast.
- Server: a malformed URL (e.g. `/%`) no longer crashes the process; only `index.html` is served (not `server.js`/`package.json`); chat is rate-limited.
- Sound setting reads/writes are safe when browser storage is blocked.
- 30 FPS Potato Mode cap no longer drops to ~20 FPS on 60 Hz screens because of frame-time jitter.
- Previous fixes kept: `roundRect` polyfill for older Android browsers, render loop survives a bad frame, and the mobile HUD no longer clips.

## Rendering and visual updates

- Mobile canvas now uses the device pixel ratio, capped at 2x on low-end phones and 2.5x elsewhere. This removes the old 1x low-end rendering that made the game look soft or blurry.
- The mobile low-end frame pacing remains capped around 30 FPS to help control heat and lag.
- The canvas uses an opaque 2D context. (The earlier `desynchronized` option was removed: on some Android phones it showed half-drawn frames, so the player, minimap and object icons flickered in and out.)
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


## Long-term progression update

- **Gear drops:** normal monsters, mini bosses and bosses can drop Common, Rare, Epic and Legendary weapons, armor and charms. Major bosses have signature drop items (including Glacier Titan's Glacierfang).
- **Materials and crafting:** monster kills drop regional materials such as Slime Gel, Frost Shards, Void Cores, Crystal Fragments, Ember Cores, Abyssal Scales and Dune Fiber. Resource nodes also award materials. Craft equipment at the Obsidian Forge.
- **Skill tree:** each player level grants one talent point. Upgrade Dash Cooldown, Skill Damage, Critical Chance and Life Steal (five ranks each).
- **Boss Rush and Endless Tower:** solo challenge runs use boss/mini-boss waves and award Rush Tokens. Tokens buy exclusive Legendary gear and outfit colors.
- **Pets and companions:** rare monster/boss drops can add companions to the collection. Equip one to follow you and attack nearby enemies; companions gain XP and levels.
- **Daily / weekly challenges and achievements:** kill goals award materials, gear or Rush Tokens. Achievements track kill milestones, boss victories and gear collection.
- **Prestige:** reach Player Level 250 to reset player-level combat growth and talents while keeping element mastery, gear, materials and pets. Each prestige gives a permanent +5% damage bonus.
- **Save compatibility:** all progression fields are added to the existing player object and saved with the original local keys. No save reset or storage clearing is needed.

Boss Rush / Endless Tower are currently solo modes. Gear, material and companion rewards also process from the existing multiplayer reward messages.
