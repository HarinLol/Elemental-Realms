# Elemental Frontier

A browser-based top-down elemental monster RPG. It uses plain HTML/CSS/JavaScript and a small Node.js WebSocket server.

## Deploy on Render

Keep these four files together in the repository root:

- `index.html`
- `server.js`
- `package.json`
- `README.md`

Use a Render **Web Service** with the Node runtime and the start command `npm start`. The server listens on Render's `PORT` environment variable. No external Node packages are needed, so `npm install` is not required.

## Play

Open the hosted URL in a modern browser. On a phone, use the left joystick to move, and the Attack, Skill, and Interact buttons on the right. Keyboard controls are WASD / arrow keys to move, Space to attack, Q for the element skill, E to interact, and H to use a potion.

## Mobile resume and movement recovery fix

This update addresses the issue where the joystick knob responds but the character stops moving after returning to the game from another browser tab or app.

- The movement simulation and canvas renderer now use separate, restartable animation loops with generation guards, so a resumed page cannot leave an old loop in control or create duplicate loops.
- Returning to the page through `visibilitychange`, `pageshow`, or window focus resets stale touch/keyboard input, recalibrates the canvas, resets frame timing, and restarts both loops.
- Leaving the page clears held movement and saves progress; returning does not reset the character's position, level, element, coins, or inventory.
- The joystick disables browser text-selection / callout behavior, and stale pointer capture is cleared when touch ends or the page loses focus.

**Save compatibility:** the local save keys are unchanged: `elemental_frontier_save_v1` and `elemental_frontier_save_backup_v1`. Deploying this update does not require clearing browser data. Do not clear the site's storage or browser data; character progress is stored locally on the device and browser that created it.

## Game features

- Ten elemental choices and V1–V4 progression.
- Expanded 3600 × 2400 world with Frostfall, Sunscar Dunes, Tideglass Coast, and Ashen Reach.
- Twelve additional monster species (24 monster spawns), three major bosses, shops, portals, resources, and hidden treasure chests.
- Mobile-friendly rendering optimisations, animated combat effects, telegraphed monster attacks, and synthesized sound effects.
- Shared online world: players can see each other's avatars and positions, use chat, and fight shared monsters. Character progression is stored locally per browser; it is not a cloud account save.

## Notes

- Local save data does not automatically sync between devices or browsers.
- Anyone who opens the same hosted URL can join the shared frontier. Invite-only matchmaking and account-based cloud saves are not included in this version.
