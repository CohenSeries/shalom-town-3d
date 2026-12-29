# Pie Duo 3D Adventure Game — Production Study & Technical Plan

**Prepared:** 2026-12-29  
**Scope:** Pie Duo as the parent digital platform; Pie OS as its operating system; Cohen Laban Universe and its game cartridges running inside Pie OS.  
**Status:** Research and production plan. This document does not claim a new build, engine migration, or device test.

## 1. Executive finding

A professional 3D adventure game is not a 3D scene with a controllable camera. It is a coordinated production of:
- a responsive player controller and camera;
- a readable, navigable world;
- authored characters, rigs, animation and interaction;
- mission, puzzle, combat or challenge logic;
- progression, inventory and rewards;
- save/load and world-state persistence;
- sound, dialogue, accessibility and UI;
- streaming, performance budgets, automated tests and target-device acceptance.

The current CohenSeries/shalom-town-3d repository already contains a browser-based Pie Duo / Shalom Town ecosystem and multiple cartridge prototypes. Its README explicitly distinguishes the Alef–Bet and Hebrew Grammar learning journeys from a full 3D action-adventure production. The separate Gold Alone cartridge is documented as a playable browser vertical slice, not an Unreal production game. Do not describe either prototype as a finished console-grade game.

## 2. Current technical baseline (from repository audit)

- The project uses a browser-first 3D direction and Three.js is named in the existing graphics audit.
- The v3.7 graphics audit inventories 25 GLB models, about 5.94 MB total; none had animation clips or skin rigs at that audit point.
- The same audit identifies static character assets and procedural town forms as the quality ceiling: character rigging and animation are higher priority than adding more post-processing.
- The Pie Duo platform has two displays only. They support two independent workspaces or one continuous wide workspace. Do not add a third display or bottom screen.
- Cartridges are independent experiences. Ejecting a cartridge must not erase its progress. Device posture, active cartridge and game progress are separate state domains.
- Existing architecture notes describe a browser prototype, local progress and manual real-device checks still pending. Treat those limitations honestly.

## 3. Recommended runtime architecture

### Platform shell
Pie Duo → Pie OS → cartridge launcher/runtime → selected game cartridge.

The game must not own or replace the Pie Duo device shell. It receives a defined viewport from Pie OS and adapts to:
1. dual-display mode: independent UI/workspaces across the two panels;
2. unified mode: one continuous wide game viewport spanning both panels;
3. supported orientation and posture changes without resetting game progress.

The game should have a viewport/layout adapter, not hard-coded assumptions about a single phone aspect ratio.

### Game modules
- **GameApp / CartridgeLifecycle:** mount, pause, resume, unload and release resources cleanly.
- **WorldRuntime:** scene graph, lighting, environment, collision, streaming and level transitions.
- **PlayerController:** input abstraction, movement, jump, camera-relative locomotion and interaction.
- **CharacterRuntime:** canonical skeleton, animation state machine, IK/contact handling and cosmetic variants.
- **InteractionSystem:** raycast/proximity targeting, prompts, interactable interface and contextual actions.
- **MissionSystem:** mission graph, objectives, triggers, prerequisites, fail/retry and completion.
- **DialogueSystem:** authored dialogue, subtitles, branching flags and accessibility.
- **Inventory / Collection:** collected objects, letter companions, tools, keys and rewards.
- **SaveService:** versioned, validated game progress independent of cartridge dock state.
- **AudioService:** centralized music, ambience, effects, dialogue and mix controls.
- **Telemetry / QA hooks:** frame time, load time, interaction errors, save migration and deterministic test fixtures.

Keep these systems data-driven and testable. Do not place all game logic in one large scene or UI component.

## 4. Production pipeline

1. **Game design:** define player fantasy, core loop, mission goals, controls, failure/retry, rewards and accessibility.
2. **Greybox:** build a small blockout with primitive geometry. Prove scale, routes, sightlines, camera, collision and mission pacing before polishing.
3. **Asset production:** model in Blender or another DCC tool; use consistent scale, pivots, naming, UVs, materials and texture budgets.
4. **Rigging:** create a canonical skeleton for each character family; skin weights; validate deformation; keep proportions and identity locked.
5. **Animation:** author idle, walk, run, turn, start/stop, jump, land, interact, climb and emotional/dialogue clips as needed. Use a deterministic state machine and blend rules. Add foot IK and contact validation after core locomotion works.
6. **Export/import:** deliver GLB/glTF with validated materials, skeleton, clips and texture formats. Add automated asset checks for missing textures, invalid transforms, unsupported extensions, excessive materials and absent required clips.
7. **Gameplay:** implement movement, collision, interaction, puzzles, mission progression, enemies/companions and reward logic in small independently testable modules.
8. **World art:** replace greybox assets with modular environment kits, consistent scale, collision proxies, lighting, landmarks, occlusion and level-of-detail variants.
9. **Audio/cinematics:** synchronize dialogue, subtitles, animation events and sound from one authoritative timeline; keep gameplay state and cinematic state transitions explicit.
10. **Persistence:** save stable IDs and state, not transient scene object references. Version saves and migrate old versions safely.
11. **Optimization:** profile on target phones/tablets first; use instancing, batching, texture compression, LODs, frustum/occlusion culling, asset streaming and bounded post-processing.
12. **Release QA:** run automated tests, browser/device matrix, touch/gamepad/keyboard tests, reduced-motion checks, repeated load/unload, orientation changes and save migration.

## 5. Recommended first playable 3D adventure slice

Do not begin with an enormous open world. Build one polished, repeatable mission that proves the full loop.

**Suggested Shalom Town slice:**
- one compact district with a clear start, destination and return route;
- one player avatar with stable third-person camera;
- one Hebrew-letter companion with idle, follow, greet and discovery reactions;
- three discoverable letter objects or learning stations;
- one environmental puzzle using observation and a letter clue;
- one NPC conversation with readable subtitles;
- one collectible/reward and a visible mission-completion state;
- save, quit, reload and resume with the same collected items and objective state.

A mission should demonstrate: explore → notice → interact/learn → solve → earn → save → return. The educational content must be accurate and legible, not decorative filler.

## 6. Character and animation quality gate

The prior graphics audit shows that static GLBs are the most important quality bottleneck. Prioritize:
- one hero character rig and one companion rig;
- validated skeleton hierarchy and skin weights;
- at least the core locomotion/interact animation set;
- foot planting and floor contact;
- no character root drift between animation and controller;
- stable proportions, costume and material identity across all clips;
- LODs and reduced material count for mobile.

Do not spend the first quality sprint on expensive bloom, ambient occlusion or cinematic effects while the characters remain unrigged.

## 7. Performance and acceptance gates

Proposed targets, to be measured rather than assumed:
- target 60 fps on agreed capable devices; define a lower-tier fallback profile;
- stable frame pacing under movement, camera rotation and interaction;
- no unbounded memory growth after repeated cartridge mount/unmount;
- no lost progress after reload, orientation change or cartridge ejection;
- no UI controls placed under unsafe areas or hinge boundaries;
- touch, keyboard and gamepad input map to the same gameplay actions;
- reduced-motion mode limits camera shake, rapid flashes and nonessential motion;
- every mission can be completed and retried without a page refresh;
- no acceptance claim without test logs or real-device evidence.

## 8. Engine strategy

**Near-term:** continue the existing browser-first Three.js runtime for the Pie Duo cartridge experience. It is the shortest route to a playable, shareable prototype that can run inside Pie OS and adapt to its dual/unified display modes.

**Long-term option:** evaluate Unreal Engine 5 for a separate high-fidelity production build if the project needs advanced cinematic tooling, large-world streaming, complex character systems or console-class output. Unreal's Gameplay Framework separates game rules, player controllers, pawns, game state and player state; its Behavior Trees and Gameplay Ability System can support AI decisions and reusable abilities. This would be a deliberate production fork, not a claim that the current browser app has already migrated.

Do not choose Unreal merely because it looks impressive in demos. Compare platform deployment, team capability, build size, mobile performance, content pipeline and cartridge integration first.

## 9. Work order

**P0 — Inspect and baseline**
- record current branch/commit and run existing automated checks;
- map current entry points, scene ownership, asset loading and save keys;
- confirm the active Shalom Town 3D route and its current controls;
- reproduce on phone and desktop; record actual frame time and memory.

**P1 — Character foundation**
- rig one hero and one companion;
- integrate animation clips and locomotion state machine;
- validate camera follow, collision, foot contact and touch controls.

**P2 — Mission foundation**
- create one greybox district;
- implement interaction, objective graph, one puzzle, one reward and retry;
- persist mission state through reload and cartridge ejection.

**P3 — Art and sound**
- replace greybox assets with a coherent modular art kit;
- add lighting, environment audio, dialogue/subtitles and visual feedback;
- preserve readability and performance on mobile.

**P4 — Device integration**
- validate dual-display and unified-wide modes;
- verify orientation changes, pause/resume, focus changes and cartridge lifecycle;
- keep game save data separate from Pie OS shell state.

## 10. Reference documentation

- Unreal Engine Gameplay Framework: https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-framework-in-unreal-engine
- Unreal Engine Behavior Trees: https://dev.epicgames.com/documentation/en-us/unreal-engine/behavior-tree-in-unreal-engine-overview
- Unreal Engine Gameplay Ability System: https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine
- Unreal Engine Character Movement: https://dev.epicgames.com/documentation/en-us/unreal-engine/character-movement-component
- Three.js WebGLRenderer: https://threejs.org/docs/pages/WebGLRenderer.html
- Godot 3D navigation concepts: https://docs.godotengine.org/en/latest/tutorials/navigation/navigation_introduction_3d.html
- Godot save-game design: https://docs.godotengine.org/en/latest/tutorials/io/saving_games.html

## 11. Honesty rule

A design document is not a build. A static model is not an animated character. A browser prototype is not a console production. A local save is not cloud sync. A screenshot is not a device test. Every milestone must identify what was changed, what was run, what passed, what failed and what still needs human/device verification.
