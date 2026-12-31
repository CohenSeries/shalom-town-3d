# Pie Duo — Astra + Unreal-Class Spatial Production Strategy

**Status:** Engineering direction and implementation contract  
**Branch:** `pie-duo-aaa-spatial-engine`  
**Parent product:** Pie Duo  
**Operating system:** Pie OS  
**Visual and interaction source of truth:** Shalom Town  
**Motto:** Be a light. Be saved.

## 1. Executive decision

Build Pie Duo as a coherent spatial-computing platform, not a collection of flat web pages and not a single game pretending to be an operating system.

Use an engine strategy that gets a real, shareable product working early while preserving a path to premium Unreal-class production:

- **Now — Three.js / WebGL (and WebGPU where supported):** continue the existing browser runtime as the executable Pie Duo platform. It runs on the web, Android browsers and installable PWA surfaces; it can host the two-display model, spatial OS, cartridge experiences and Shalom Town world without requiring users to install a heavyweight game engine.
- **Production content — Blender + glTF/GLB:** author optimized models, rigs, animation clips, environments, materials and props in a repeatable asset pipeline.
- **High-end benchmark — Unreal Engine 5:** study and selectively adopt proven production techniques: physically based materials, Lumen-style lighting goals, Nanite-inspired geometry budgeting/streaming concepts, World Partition-style world streaming, animation state machines, IK, Niagara-like VFX discipline, Sequencer-style cinematic timelines, gameplay ability/state architecture, profiling and automated functional tests.
- **Astra-class AI-assisted engineering:** use strong reasoning agents for architecture, code generation, debugging, test design, asset briefs, documentation and independent review. AI is an assistant in the development workflow, not an undisclosed autonomous agent inside the product. Require human review and reproducible tests for code and content changes.

Do not claim that the current browser prototype is Unreal Engine, uses Lumen/Nanite, or has console-grade performance. Reproduce the desired user-visible quality with the available runtime, and label any future native Unreal build as a separate target until it exists.

## 2. Immutable product rules

1. Pie Duo is the parent digital 3D platform; Pie OS runs inside it; Cohen Laban Universe, Cohen Series and all other experiences live inside Pie OS as apps/cartridges.
2. The device has **exactly two displays**. They support two independent workspaces and one continuous unified workspace spanning both displays. No third screen, bottom screen or hidden auxiliary display.
3. Device posture, display mode, orientation, active cartridge, dock inventory and each cartridge's saved progress are separate state domains.
4. Multiple cartridges may remain docked simultaneously and each is independently selectable and ejectable. Ejecting never deletes progress.
5. Shalom Town is the single visual and interaction source of truth across device shell, Pie OS, settings, shelf, Bible, games and all experiences.
6. Preserve working routes, content, canon, accessibility and local progress during migration. Never replace functioning features with static mockups.
7. 3D must improve spatial understanding and delight without reducing text legibility, usability or accessibility.

## 3. Target runtime architecture

```
Pie Duo Device
  └── Pie OS
      ├── Spatial compositor / two-display layout adapter
      ├── Input, focus, accessibility and motion services
      ├── World + lighting + material system (Shalom Town)
      ├── Cartridge magazine / lifecycle manager
      └── Experience runtime
          ├── Cohen Laban Universe
          ├── Cohen Series
          ├── Bible
          ├── Alef–Bet / Hebrew Grammar
          ├── Cluster Dual
          ├── Gold Alone
          ├── Academy / Theater / Storehouse
          └── future cartridges
```

### Core services

- **DeviceScene:** one authoritative Three.js scene and device hierarchy; exactly two panel groups, two display surfaces and one hinge.
- **DisplayLayoutService:** dual, unified, focus and orientation layouts; maps one logical workspace to one or both existing displays without creating another display.
- **SpatialUI:** scene-integrated controls, windows, panels, cards, shelves, menus and text. Use SDF/MSDF or high-resolution text rendering; maintain crisp type at all supported scales.
- **WorldRuntime:** environment streaming, lighting, collision, spatial audio zones, object interaction and scene transitions.
- **InputRouter:** touch, pointer, keyboard and gamepad mapped to semantic actions; screen input is never mistaken for device orbit or hinge input.
- **CartridgeManager:** discover, dock, select, launch, pause, resume and eject; isolate lifecycle and resources per cartridge.
- **SaveService:** versioned, validated, independently scoped progress; save stable IDs and data, never transient scene object references.
- **CharacterRuntime:** skeletons, animation state machines, blend spaces, IK/contact and cosmetic identity.
- **Mission/Interaction services:** data-driven objectives, triggers, dialogue, puzzles, rewards and retry states.
- **Audio/VFX services:** centralized mixing, spatial sound, restrained particles, transition effects and reduced-motion alternatives.
- **Quality telemetry:** frame time, memory, load time, errors, asset validation and deterministic test hooks.

## 4. Unreal-class quality translated to the browser runtime

| Production capability | Browser implementation direction | Acceptance evidence |
|---|---|---|
| Physically based rendering | Three.js physically based materials, environment maps, calibrated roughness/metalness, tone mapping | Material review across bright/dark scenes and mobile GPUs |
| Global illumination look | Baked/probe lighting and carefully budgeted dynamic lights; WebGPU path only after capability detection | Stable lighting, no visual popping, measured frame cost |
| Dense geometry | Blender LODs, instancing, mesh simplification, frustum/occlusion culling | Scene complexity and frame-time profile |
| Large worlds | Chunked district streaming, async asset loading, bounded caches | District transitions without stalls or memory growth |
| Character animation | Rigged GLB assets, animation mixer/state machine, retargeting policy, IK for feet/hands where justified | Walk/run/turn/stop/interact clips and contact tests |
| Cinematics | Timeline-driven camera, animation, dialogue, subtitles and audio events | Repeatable scene playback, skip/replay and save-safe transitions |
| VFX | GPU/CPU particles selected by capability, restrained bloom/glow, pooled effects | Effects budget and reduced-motion fallback |
| Gameplay framework | Small typed/data-driven systems and explicit state transitions | Unit and integration tests for mission/save/cartridge state |
| Editor workflow | Blender source assets, manifests, validation scripts and preview scenes | Reproducible asset import and review checklist |
| Profiling | Browser performance marks, frame-time sampling, memory and load metrics | Recorded test runs on named devices |

Avoid copying Unreal-specific feature names into the product as claims. The objective is the quality and production discipline, not a misleading engine label.

## 5. AI-assisted production workflow

For each meaningful change, use a controlled agent loop:

1. **Architect:** inspect the current repository and relevant specs; write a small implementation plan and identify regressions.
2. **Builder:** make the smallest coherent code/content change on a feature branch.
3. **Test designer:** add or update unit, integration, visual and interaction tests.
4. **Independent reviewer:** inspect the diff against requirements, security, performance, accessibility and existing product canon.
5. **Verifier:** run the build and tests, inspect the rendered experience on desktop and Android-sized viewports, and report evidence.
6. **Human approval:** merge or publish only after review. Do not let agents silently alter canon, delete data or represent unbuilt features as complete.

AI agents must not receive unrestricted access to user data or credentials. Any future in-product assistant must disclose itself, use scoped permissions, support stop/suspension and maintain auditable actions.

## 6. First production vertical slice

Do not expand the world before proving one polished loop. Build a single Shalom Town district as a native Pie OS cartridge:

- launch from the spatial cartridge shelf without leaving Pie Duo;
- one compact district with landmarks, a start point and a destination;
- one controllable avatar with third-person camera and reliable collision;
- one Hebrew-letter companion with idle, follow, greet and discovery reactions;
- three accurate, readable letter-learning stations;
- one observation-based environmental puzzle;
- one NPC conversation with subtitles;
- one collectible and a mission-complete reward;
- save, eject, reinsert, reload and resume with progress intact;
- run in dual-display and unified-display modes, with responsive orientation changes.

The gameplay loop is **explore → notice → interact/learn → solve → earn → save → return**.

## 7. Asset and animation pipeline

- Model and stage in Blender using agreed real-world scale, naming, pivots and origin conventions.
- Export GLB/glTF with validated PBR materials, textures, skeletons and animation clips.
- Establish canonical skeletons for hero and companion character families before producing many characters.
- Required starter clips: idle, walk, run, turn, start/stop, jump, land, interact, greet and talk.
- Validate skin weights, root motion policy, floor contact, foot sliding, clip duration and identity consistency.
- Produce LODs, texture compression variants and collision proxies.
- Keep source assets and export artifacts separate; record source, license, version and optimization settings in an asset manifest.

## 8. Performance and accessibility gates

Targets are proposals until measured on named devices:

- Aim for 60 fps on capable devices; provide a measured lower-tier profile.
- Avoid long main-thread tasks during navigation and cartridge transitions.
- No unbounded memory growth after repeated launch/eject cycles.
- No lost progress after reload, orientation change, display-mode change or cartridge ejection.
- Touch targets must be usable and must not straddle the hinge or unsafe areas.
- Support keyboard and gamepad semantic action parity where available.
- Provide text scaling, contrast, captions/subtitles, screen-reader labels and reduced-motion behavior.
- Avoid flashes, excessive camera shake, scroll hijacking and forced motion.
- Measure cold load, warm load, frame pacing, GPU/CPU cost, memory and asset download size.

## 9. Migration sequence

### Sprint A — audit and protect
- Inspect current `duo-lab` scene, device hierarchy, screen textures, spatial controls and cartridge runtime.
- Inventory every flat, canvas, iframe and scene-integrated surface.
- Capture baseline tests and save-state fixtures.
- Add automated assertions for exactly two display meshes and the dual/unified display contract.

### Sprint B — spatial OS foundation
- Replace canvas-painted screen mockups with scene-backed UI primitives in small increments.
- Implement unified layout as one continuous logical workspace across the two panels.
- Move core navigation, settings, notifications and shelf into the Shalom Town spatial scene.
- Preserve transitional iframe compatibility only for unmigrated experiences and label it honestly.

### Sprint C — first native 3D cartridge
- Deliver the Shalom Town vertical slice described above.
- Implement lifecycle cleanup, save isolation and orientation continuity.
- Add interaction and regression tests before visual expansion.

### Sprint D — asset quality
- Rig and animate hero and companion.
- Upgrade environment kit, materials, lighting and spatial audio.
- Add cinematic and VFX systems only after gameplay and performance budgets are stable.

### Sprint E — expand and evaluate Unreal
- Migrate one cartridge at a time.
- Evaluate an Unreal Engine 5 native build only if browser constraints demonstrably block required fidelity or performance.
- If justified, prototype one representative scene in Unreal and compare quality, staffing, build size, mobile support, distribution and maintenance cost before committing to a full engine migration.

## 10. Definition of done

A feature is not complete because its plan or code exists. It is complete only when:

- it runs in the actual Pie Duo experience;
- both display modes and orientation behavior are verified;
- no third/bottom display exists;
- interactions work with the intended input methods;
- content remains readable and accessible;
- cartridge lifecycle and save persistence survive repeat testing;
- build/test logs and visual evidence are recorded;
- an independent reviewer has inspected the change;
- known limitations are stated plainly.

## 11. Immediate engineering priorities

1. Preserve and inspect the current Pie Duo Device Lab; do not start a competing shell.
2. Add the two-display regression guard before further visual work.
3. Build a real scene-backed Pie OS home/navigation slice.
4. Make one cartridge fully native 3D end-to-end.
5. Rig and animate one hero and one Hebrew-letter companion.
6. Profile the same slice on desktop and Android before adding expensive effects.
7. Keep the Unreal 5 benchmark as a quality reference and optional native production path, not a premature rewrite.

**Truth label:** This document defines the implementation strategy. It does not claim that the listed systems have already been built, tested, or shipped.
