# Pie Duo — Full 3D Migration Assessment

Status: **Architecture target defined; migration not complete.**  
Reference implementation: `duo-lab/index.html`  
Visual source of truth: Shalom Town.

## Non-negotiable product rule

The Pie Duo device, Pie OS, and every cartridge experience must be native parts of one coherent, navigable 3D world. The device is not a flat mockup, and the apps are not flat web pages floating over a 3D wallpaper. The existing two-display contract remains absolute: exactly a left and right display, independently usable or combined into one continuous display. No third/bottom display.

## Implementation log

### First spatial Pie OS control slice — committed

The Device Lab now imports `duo-lab/spatial-cartridge-controls.js` and attaches four native Three.js cartridge-control meshes to each of the two existing panel groups. The controls use translucent physical materials, raised geometry, per-cartridge identity, active/loaded visual states, and raycast hit targets that open the corresponding cartridge. They are attached to the existing left and right panels; no third or bottom display is introduced. Each control now includes a raised voxel-style 3D label (UNIV, SERIES, BIBLE, DUAL) plus accessible semantic identity metadata.

This is deliberately a first vertical slice, not completion of Phase 1 or Phase 2. The canvas-rendered screen content, HTML/CSS control surface, and iframe-based legacy app runtime remain transitional and still need replacement. The 3D controls are currently a small subset of the full Pie OS navigation and do not yet provide native 3D app experiences. Browser-rendered visual QA and target-device touch QA remain outstanding.

## Verified current implementation observations

These are source-code observations, not assumptions about what a screenshot might show:

1. The Device Lab already uses Three.js `WebGLRenderer`, a Three.js scene, camera, lights, orbit controls, a device group, two panel groups, a gold hinge, and translucent `MeshPhysicalMaterial` shell material.
2. Each display currently uses a `CanvasTexture` generated from a 2D canvas. `paintScreen` and `paintUnified` draw flat 2D layouts onto the display texture. This is a useful display-surface prototype, but it is not a fully 3D Pie OS interface.
3. The cartridge runtime currently mounts routed experiences in an HTML `iframe` outside the Three.js device scene. This preserves existing app functionality, but it does not satisfy the product-wide 3D-world requirement.
4. The Device Lab's device-stage controls, cartridge shelf, mode selectors, settings and status UI are ordinary HTML/CSS controls around the canvas. They are usable prototype controls, but they are not yet spatial 3D objects in the Shalom Town world.
5. The two-panel model and display-mode state already exist. Preserve and extend them rather than rebuilding a competing device or introducing extra screens.

## Target architecture

### A. 3D Pie Duo device
- Keep one authoritative Three.js device scene and one device model hierarchy.
- Preserve exactly two display meshes, two panel pivots, a center hinge and the current dual/unified display state contract.
- Improve the device as a complete 3D object: front and rear surfaces, edge profiles, ports/buttons where specified, camera details, layered translucent shell, reflective trim, hinge caps, and coherent materials.
- Add real interaction states to the model: closed, partially open, fully open, tabletop, portrait and landscape. Avoid decorative geometry that implies nonexistent hardware or a third screen.
- Make the device itself navigable with touch, pointer, keyboard and reduced-motion support.

### B. Spatial Pie OS
- Replace the 2D canvas-painted app mockups with a scene-backed 3D UI layer attached to each display surface.
- In dual mode, each display owns a separate spatial workspace and focus/navigation state.
- In unified mode, both display surfaces render one continuous scene-space workspace with no visual seam in content flow.
- Focus mode may prioritize one of the two existing panels; it must not create another display.
- Menus, windows, buttons, cards, settings, shelf objects, notifications and navigation should be meshes or scene-integrated UI surfaces with depth, lighting, hit targets and accessible semantic labels.
- Text must remain crisp and readable. Use appropriate texture resolution or SDF/MSDF text; do not sacrifice legibility for 3D effects.

### C. Spatial cartridge system
- Represent each cartridge as a modeled, selectable, dockable 3D object with distinct translucent finish and clear identity.
- Animate insertion, docking, selection, featured state and ejection in the same world.
- Multiple cartridges remain independently docked and independently ejectable.
- Ejection changes dock state only; it must not delete the cartridge's saved progress.
- The shelf is a spatial object in the environment, not a third screen or a conventional flat card list.

### D. Native 3D experiences
- Convert each experience into an environment or spatial object system that runs within the shared world: Cohen Laban Universe, Cohen Series, Bible, Alef–Bet Journey, Hebrew Grammar, Cluster Dual, Gold Alone, Pie Office, Academy, Theater and Storehouse.
- Each experience owns its content and progress, while Pie OS owns shared navigation, display layout, input, accessibility, cartridge lifecycle and world-level visual tokens.
- Existing 2D pages may be embedded only as a temporary compatibility bridge during migration. They must be labelled transitional in the implementation inventory and must not be called fully 3D.
- Preserve scripture accuracy, Cohen Series canon, learning content, game rules and local progress while rebuilding presentation and interaction.

## Migration sequence and acceptance gates

### Phase 1 — Device and display foundation
- Audit all display and panel meshes; assert exactly two display surfaces.
- Improve the device shell and hinge as actual 3D geometry.
- Add scene-integrated spatial UI primitives and text rendering.
- Verify dual mode, unified mode, focus mode, hinge movement, orientation and camera controls.
- Regression test that no third/bottom display exists.

### Phase 2 — Pie OS spatial shell
- Move Home, settings, navigation, notifications and cartridge shelf into the 3D scene.
- Replace screen canvas mockups with scene-backed UI.
- Replace external HTML app-runtime presentation with an in-scene experience host. Keep iframe compatibility only for routes not yet migrated.

### Phase 3 — Experience conversion
- Migrate each cartridge one at a time.
- Validate touch, keyboard, gamepad where supported, screen-reader descriptions, text scale, contrast and reduced motion.
- Validate save isolation, reload persistence, simultaneous docked cartridges and independent ejection.

### Phase 4 — Performance and release verification
- Test on representative desktop and mobile devices, including Android touch devices.
- Measure frame rate, memory, load time, scene complexity and text clarity.
- Run automated checks plus manual visual and interaction review.
- Obtain an independent code/design review before calling the experience production-ready.

## Definition of done

The project is not "fully 3D" until:
- The device is a complete interactive 3D object.
- Both displays are real scene surfaces and preserve the two-display contract.
- Pie OS navigation, settings, shelf and controls are spatial 3D.
- Each shipped cartridge experience is rendered and interacted with as a native part of the Shalom Town 3D world.
- No required workflow depends on a flat page overlay as its final presentation.
- Accessibility, readability, persistence, performance and regression checks pass on target devices.

## Engineering guardrails

- Do not delete working routes or local progress as part of visual migration.
- Do not silently replace functional features with static mockups.
- Do not claim a 3D conversion, test pass or production readiness without inspecting the actual rendered result and test evidence.
- Keep the Shalom Town visual language consistent across materials, lighting, typography, motion, spatial layout and sound.
- Keep exactly two displays under every mode, orientation and animation state.
