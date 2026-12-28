# Gold Alone 0.2 — 3D Mansion Slice

**Branch:** `gold-alone-v02-3d-mansion`  
**New entry:** `gold-alone-3d.html`  
**Preserved:** `gold-alone.html` remains the 0.1 mechanics proof on the main branch.

## What changed
- Added a browser-rendered 3D mansion using Three.js 0.160.0 from jsDelivr.
- Added a third-person player avatar, follow camera, drag-to-orbit camera yaw, mansion shell, large windows, furniture, winter tree, vault, lighting, and decorative details.
- Added two raider agents that pursue the player at close range and otherwise pressure the vault.
- Added three proximity-activated, non-lethal gadget fields: Foam Burst, Holo-Decoy, and Glitter Slide.
- Added combo scoring, core integrity, a three-minute survival goal, pause/resume, restart, keyboard movement, and touch directional controls.
- Kept all game code in a single HTML file; no build step or paid asset dependency.

## Controls
- Move: WASD or arrow keys.
- Interact: E while near a gadget station.
- Camera: drag horizontally on the game view.
- Touch: on-screen directional pad and gadget buttons.
- Pause / resume: PAUSE button or Escape.
- Restart: RESTART button.

## Run locally
Open `gold-alone-3d.html` from a static web server or a browser that permits ES-module loading. The Three.js module is loaded from jsDelivr, so the first run requires an internet connection. No account or paid service is required.

## Verification status
- GitHub confirmed the new HTML file was committed to this feature branch.
- This is a new 3D browser vertical slice, not a production Unreal Engine build.
- A browser/device playtest has not yet been completed in this workflow.
- Performance, mobile GPU compatibility, collision behavior, enemy navigation around furniture, accessibility, and audio/animation synchronization remain QA gates.
- Do not merge or describe the build as production-ready until desktop and mobile playtests pass.

## Next engineering gates
1. Launch the page on desktop and Android Chrome; check module load, WebGL initialization, resize, and frame pacing.
2. Test all controls, gadget activation range, enemy pursuit, combo scoring, pause, restart, win, and loss states.
3. Add collision volumes and room-aware enemy navigation; current agents use direct pursuit and may cross furniture.
4. Add a true room-to-room mansion layout with doors, corridors, upstairs/service spaces, and authored objective progression.
5. Replace primitive characters and props with original, consistently rigged assets; add synchronized animation, sound, dialogue, and cinematic intro.
6. Add save-safe cartridge progress integration without coupling saved progress to dock/eject state.
