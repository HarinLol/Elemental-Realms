# Elemental Frontier

A browser-based top-down elemental monster RPG. It is built with plain HTML/CSS/JavaScript and a small Node.js WebSocket server. No Replit project or account is required.

## Play the solo version

1. Open `index.html` in a modern browser (Chrome works well).
2. Choose one of the 10 elements, customise your adventurer, and enter the frontier.
3. Your progress is saved in that browser on that device.

The solo version works without the server. It has local monsters, rewards, shops, chests, challenges, and trials.

## Run the online version

Online mode lets connected players see each other's avatars and positions, use the shared chat, see each other move and attack, and fight the same monsters with shared health. Monster rewards are granted to everyone who contributed and nearby allies when the monster is defeated.

1. Install Node.js 20 or newer on a computer or server.
2. In this folder, run:

   ```bash
   npm start
   ```

   There are no external Node dependencies, so `npm install` is not required.

3. Open `http://localhost:3000` in a browser.
4. To play with friends over the internet, host this folder on a Node.js hosting service that supports persistent WebSocket connections, then share its public URL. Everyone must open the same hosted URL.

The server listens on the `PORT` environment variable (or port 3000 by default). It serves `index.html` and the WebSocket endpoint from the same host.

## Visual and audio upgrades

- The mobile minimap is positioned above the touch-control area.
- Monsters have larger silhouettes, animated idle poses, hit flashes, health bars, and telegraphed attacks.
- Attacks and skills use elemental impact effects, camera shake, and synthesized Web Audio sound effects.
- Sound can be switched on/off from the in-game menu. Audio starts after the first player interaction to respect browser autoplay rules.

## Controls

- Move: `WASD` or arrow keys. On phones, use the left joystick.
- Basic attack: `Space` or Attack.
- Element skill: `Q` or Skill.
- Interact: `E` or Interact.
- Health potion: `H` (also available from the menu).

## Progression

- Start with one element at element level 0 (V1).
- V2: element level 50.
- V3: element level 100 and complete the Keeper's Challenge.
- V4: element level 200, complete V3, and complete the Ancient Trial.
- Find the Frontier Supply in the starter town, the Element Shrine near the lake, and the hidden Wanderer Stall in the southern forest.
- Switching elements at the shrine resets that element's mastery to 0. Player level, coins, and inventory remain.

## Notes

- Save data is stored in the browser's local storage. It does not automatically sync between devices.
- The online server syncs player appearance and movement, combat animations, chat, shared monster health, and co-op rewards. Character progression is currently stored locally in each player's browser.
- This is a playable first version. It does not yet include account login, cloud saves, invite-only party matchmaking, or anti-cheat protections. All players who open the same Render URL join the same shared frontier.


## Expanded World Update

- World size expanded to 3600 × 2400.
- Added four new regions: Frostfall, Sunscar Dunes, Tideglass Coast, and Ashen Reach.
- Added 12 new monster species (24 monster spawns total), including three major boss creatures.
- Added new outposts, shops, portals, resource nodes, and treasure chests.
- Optimized low-end/mobile rendering: capped pixel ratio, 30 FPS render target on low-end devices, reduced glow/decoration cost, bounded particle/effect counts, and slower multiplayer position broadcasts.
- Resource nodes award coins, XP, and elemental XP; portals allow fast travel between regions.

The Render service remains a Node.js Web Service. Keep the repository root files `index.html`, `server.js`, `package.json`, and `README.md` together.
