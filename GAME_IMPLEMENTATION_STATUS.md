# Pie Duo / Shalom Town — Game Implementation Status

Updated: 2026-12-29  
Branch: `feat/shalom-town-3d-vertical-slice`  
Base: `efc0f2852c25d1eba7f0ad563f2a9b66e024b389`

## Executive status

The repository now contains a first playable browser-first Three.js 3D mission slice at `adventure-lab/`, registered as a Pie OS cartridge in the Device Lab. This is an early gameplay proof, not a complete third-person adventure production.

## Canonical platform and Cohen Series rules

- Pie Duo is the parent digital platform.
- Pie OS is the operating environment inside Pie Duo.
- Cohen Laban Universe and Cohen Series are experiences inside Pie OS.
- Cohen Series contains 22 Hebrew letters, Alef Gate / C0, Seven capsules C1–C7, and the Separate Tav Final Gate.
- Current motto: **Be a light. Be saved.**
- Pie Duo has exactly two internal displays; the featured cartridge is not a third screen.

## Verified implementation in this branch

| Component | Current implementation | Remaining work |
|---|---|---|
| Pie Duo Device Lab | Three.js foldable device viewer with exactly two display panels, Dual/Unified/Focus modes, orientations, cartridge shelf | Real-phone interaction/performance acceptance |
| Shalom Town 3D Adventure | Real-time Three.js scene, third-person follow camera, geometric player avatar, keyboard/touch/gamepad input, companion follow behavior, three Hebrew-letter collectibles, Crown Gate mission objective, versioned local save | Rigged/animated production character, robust collision/navigation, authored assets/audio, richer NPC behavior, browser/device QA |
| Alef–Bet Journey | Separate playable browser learning cartridge | Broader content and accessibility review |
| Hebrew Grammar Journey | Separate six-mission learning cartridge | Broader content and accessibility review |
| Gold Alone | Top-down 2D Canvas mechanics prototype | Separate 3D production target |

## Mission 01 — The Three Letters

The first mission loop is:
1. Explore the plaza and surrounding town buildings.
2. Move with WASD/arrow keys, touchscreen joystick, or gamepad left stick.
3. Approach and collect Alef (א), Bet (ב), and Gimel (ג).
4. Unlock the Crown Gate after all three letters are collected.
5. Reach and interact with the gate to complete the mission.
6. Preserve mission progress in versioned browser-local storage.

The player and companion currently use geometric placeholder meshes. The camera follows the player with smoothing. Movement is bounded to the prototype play area; this is not yet a production collision/navigation system.

## Pie Duo integration

- The mission is registered as the `adventure` cartridge.
- It can be loaded from the Device Lab cartridge shelf and launched in the Pie OS application iframe.
- The game page is responsive and scales to the iframe viewport, so it can be presented within either Pie Duo dual-display or unified workspace mode.
- The cartridge is software; this does not imply manufactured hardware or physical cartridge compatibility.
- Pie Duo retains exactly two internal displays. The featured cartridge and game workspace are not additional screens.

## Known limitations and acceptance gates

- No skeletal character rig or validated locomotion animation clips yet.
- No full collision mesh, navmesh, or authored environmental puzzle yet.
- Companion currently follows the player; it does not yet have a full autonomous companion behavior tree.
- Gamepad input is basic and needs controller/browser testing.
- Save data is local to the browser profile; no account or cloud synchronization is claimed.
- External Three.js module loading requires an internet connection.
- Touch behavior, orientation changes, performance, accessibility, and real-phone thermal behavior remain unverified.
- The mission has automated source-contract tests; it still requires browser runtime smoke testing and visual review.

## Next build gate

1. Add robust collision and a proper interaction system.
2. Replace the geometric avatar with a rigged, animated character.
3. Add a real environmental puzzle and companion dialogue/state behavior.
4. Add mission checkpoints and save migration tests.
5. Run browser automation and test the actual published build on phones/tablets.
6. Review the 3D experience independently before describing it as production-ready.

## Claim language

- **Implemented:** present in source on a named branch.
- **Automated checks passed:** the exact CI run and test list succeeded.
- **Manual verification pending:** real browser, phone, controller, performance, and accessibility checks remain.
- **Concept / target:** intended but not yet present in code.
- **Production-ready:** reserved for a release candidate that passes the documented acceptance gates.

This status is intentionally conservative: a playable vertical slice is progress, but it is not the finished game.
