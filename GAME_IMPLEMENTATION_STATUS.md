# Pie Duo / Shalom Town — Game Implementation Status

Updated: 2026-12-29  
Repository: `CohenSeries/shalom-town-3d`  
Cohesion branch: `fix/pie-duo-cohesive-cartridge-system`

## Executive status

The repository contains a working 3D visualization of the Pie Duo device and several interactive browser experiences. It does **not** currently provide verified evidence of a complete third-person 3D adventure game.

Do not conflate the 3D device viewer with a 3D game world.

## Verified distinctions

| Project component | Current implementation | Not yet established |
|---|---|---|
| Pie Duo Device Lab | Three.js/WebGL interactive foldable-device visualization with exactly two display panels | Physical device, manufactured hardware, game engine |
| Shalom Town: Alef–Bet Journey | Separate playable browser learning experience | Full third-person 3D adventure |
| Shalom Town: Hebrew Grammar Journey | Separate six-mission browser learning experience | Full third-person 3D adventure |
| Gold Alone | Top-down 3D Three.js/WebGL gameplay prototype with a 2D Canvas tactical map, touch/keyboard controls, gadgets, raider AI and local best score | Third-person player rig/camera, authored 3D exploration, cinematic character animation, production-ready collision, console production |
| Scholar RPG | Historical design specification in the architecture changelog | Current source implementation of the referenced RPG modules |

## Repository audit findings

- `duo-lab/index.html` creates a Three.js renderer, camera, lights, model and interactive device controls. Its scene is the Pie Duo device model.
- The current repository did not return the historical `src/game/rpg/state.ts`, `input.ts`, `camera.ts`, `world.ts`, or `hud.ts` paths when fetched on 2026-12-29. Code search did not locate an active third-person player runtime.
- `gold-alone.html` creates a Three.js/WebGL renderer for the 3D arena and gameplay. Its companion tactical map obtains a 2D context with `tactical.getContext('2d')`. The current game is top-down 3D, not a completed third-person adventure.
- The third-person adventure target is therefore a future milestone, not a completed or verified feature.

## Canonical product boundaries

1. Pie Duo is the parent digital platform.
2. Pie OS is the operating environment shown on Pie Duo.
3. Cohen Laban Universe and Cohen Series are experiences inside Pie OS.
4. Shalom Town is an experience/cartridge within that ecosystem.
5. Digital cartridges are software experience containers, not a physical hardware specification.
6. Pie Duo has exactly two internal displays. Dual mode uses two independent workspaces; Unified mode spans both panels as one continuous workspace; Focus emphasizes one of the same two panels.
7. The Device Lab's 12-slot dock limit is a local browser-prototype limit only.
8. A featured cartridge is a shelf selection, not a third display or a separate screen.

## Cohen Series canon

- 22 Hebrew letters.
- Alef Gate / C0.
- Seven capsules C1–C7.
- Separate Tav Final Gate.
- Obsolete eight-capsule drafts are not current canon.
- Current motto: **Be a light. Be saved.**
- The holy-water visual motif supersedes the former sand concept. Any physical containment/material implementation remains unvalidated.

## Bible content claims

A 66-book catalogue is not proof of a complete, source-verified verse corpus or word-for-word Hebrew/Greek interlinear alignment. Report English, Hebrew, Greek, morphology, Strong's, and alignment coverage independently. The reader's content and textual integrity remain subject to source coverage and scholarly review.

## Next 3D adventure acceptance gate

Build one compact third-person 3D mission before expanding the world:

1. A real Three.js scene with terrain/architecture, camera and collision geometry.
2. One controllable player character with a validated rig and locomotion clips.
3. A third-person camera that remains stable through movement, turns and viewport changes.
4. Touch, keyboard and gamepad inputs mapped to the same actions.
5. One NPC/companion with a small, explicit behavior state machine.
6. One interaction, one environmental puzzle, one collectible and one mission-completion state.
7. Versioned local save/load that survives refresh, orientation changes and cartridge ejection.
8. Automated tests for movement/state logic and browser smoke tests.
9. Real-phone performance, touch and accessibility acceptance before any device-performance claims.

Use the existing browser-first Three.js direction for the near-term Pie Duo cartridge. Evaluate Unreal Engine as a separate production option only after comparing deployment, asset pipeline, team capacity, build size and target-device performance.

## Validation language

- **Implemented:** present in code on a named branch/commit.
- **Automated checks passed:** test command and commit are recorded.
- **Manual verification pending:** phone, touch, controller, performance and accessibility checks remain.
- **Concept / target:** design intent only.
- **Manufacturing validated:** reserved for independently inspected physical test evidence.

This status document records a repository inspection. It is not a claim that the next 3D adventure milestone has been built.
