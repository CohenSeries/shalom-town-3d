# GOLD ALONE — Pie Duo Game Cartridge

**Status:** Original concept + playable browser top-down 3D Three.js/WebGL gameplay prototype (prototype 0.3). The companion tactical map is a 2D Canvas overlay.  
**Not yet:** Unreal Engine production, final 3D character assets, cinematic voice acting, third-person adventure, console release, or production QA.

## High concept

**Gold Alone** is a futuristic holiday action-adventure comedy. During Meridian City's Winterlight celebration, a clever young resident is unexpectedly left as the last person in a high-rise penthouse when two clumsy salvage raiders attempt to steal its power source, the Winterlight Core. The player improvises harmless, elaborate gadget defenses, explores a richly detailed home, outsmarts the raiders, and uncovers why the Core matters to the whole city.

The inspiration is the broad genre feeling of clever home-defense slapstick, warm holiday atmosphere, playful invention, and a large-hearted cinematic fantasy adventure. All characters, dialogue, locations, plot, props, music, visual designs, and set pieces are original. No Home Alone character likenesses, copied scenes, dialogue, score, or protected branding.

**Tagline:** *Home is where the trouble begins.*

## Core pillars

1. **Play first:** readable goals, responsive controls, short satisfying loops, clever improvisation, meaningful secrets, and replayable challenge routes.
2. **Cinematic wonder:** a lived-in futuristic home, snow-lit city views, warm holiday light, expressive original characters, strong composition, and seamless gameplay-to-cinematic transitions.
3. **Comedy without cruelty:** slapstick gadgets use foam, holograms, harmless magnetic misdirection, glitter, bounce surfaces, and robot confusion. No lethal traps.
4. **Player authorship:** multiple gadget orders and room routes; score rewards timing, creativity, combo chains, and protecting the Core.
5. **Premium craft:** consistent character identity, stable camera, readable animation, synchronized sound, accessible controls, and predictable performance.

## Playable vertical slice 0.3

The current browser cartridge at `gold-alone.html` is a top-down 3D gameplay prototype, not a complete third-person adventure:
- Three.js/WebGL scene, perspective camera, lighting, 3D arena and game actors.
- A separate second-display tactical map drawn with the browser 2D Canvas API.
- Functional Pie Duo dual-display and unified-wide presentation controls.
- Start screen and mission briefing.
- Keyboard and touch movement.
- Three gadget stations: Foam Burst, Holo-Decoy, and Glitter Slide.
- Two AI raiders with pursuit and vault-seeking behavior.
- Core integrity, countdown, gadget count, style score, combo chain, pause, replay, and sound toggle.
- Responsive layout for phone and desktop.
- Local simulation only; no account, cloud save, multiplayer, or Unreal assets are claimed.
- This is not yet a third-person adventure: a rigged player character, third-person camera, character animation pipeline, authored environment exploration, and cinematic mission runtime remain future work.

## Full game structure

- **Act I — The Last Light:** tutorial, penthouse exploration, gadget crafting, first raid.
- **Act II — The City Below:** travel through connected skybridges, winter market, transit hub, and service levels; meet allies and discover the raiders' real motive.
- **Act III — The Golden Hour:** multi-stage defense and pursuit through a transforming tower, culminating in a non-lethal, skill-based set-piece encounter.
- **Replay:** score medals, alternate gadget combinations, hidden blueprints, challenge modifiers, speed-run route, and optional co-op design target.

## Main gameplay loop

Explore → notice a threat or puzzle → gather components → invent or select a gadget → place / lure / time it → improvise when the plan changes → chain a comic payoff → earn style and unlock new tools.

Every mission should include a safe route for first-time players and optional high-skill routes for mastery. Failure should teach, not erase long-term progress.

## Unreal Engine / Fable-quality production target

The production target is a third-person 3D game built with Unreal Engine 5-class rendering and a Fable-like sense of authored world, expressive characters, readable comedy, and reactive environments. This browser prototype is not itself an Unreal project.

### Character identity and anti-drift rules

- Each character has one canonical skeleton, proportions, materials, costume, face rig, and animation blueprint.
- Animation retargeting uses fixed reference poses and validated bone maps; no per-shot improvised skeleton changes.
- Gameplay locomotion is simulation-led. Root motion is either disabled for standard locomotion or explicitly extracted and reconciled with the authoritative movement component; never allow animation and controller velocity to compete.
- Cinematic root motion is authored against a measured scene path with start/end transforms and collision-safe anchors.
- Use one authoritative world transform per character. Camera, IK, cloth, hair, and secondary motion follow that transform; they may not independently reposition the character root.
- Lock identity-critical parameters across shots: body scale, head proportions, costume, accessory placement, material instances, and facial rig.
- Validate foot plants, hand contacts, prop attachment, floor contact, and transition poses at shot boundaries.
- Motion matching / Control Rig may improve performance but cannot override the canonical transform or break contact constraints.
- Provide deterministic animation state transitions and explicit blend windows; no unbounded additive layers.

### Cinematic camera rules

- Each cinematic has a shot list with measured camera transforms, lens, focus target, duration, and cut / blend rule.
- Camera rails and sequencer tracks use one scene timeline. Gameplay camera handoff records the last valid player camera transform and blends to the authored shot, then back to the current gameplay camera.
- Camera smoothing is frame-rate independent and clamped. No unconstrained spring arm, drifting orbit, or accumulating positional offsets.
- Motion blur, depth of field, shake, and lens effects are subordinate to readability and have reduced-motion options.
- Camera cuts must not teleport characters or change gameplay collision state.

### Audio and dialogue synchronization rules

- One master scene clock drives Sequencer, animation events, dialogue cues, subtitles, and cinematic sound events.
- Dialogue, Foley, music, and ambience use authored timecode / event markers, not independently drifting timers.
- Pause, scrub, seek, skip, and resume must update all audio and visual tracks from the same authoritative time.
- Audio uses a single managed mix graph with explicit bus routing and voice priority. No duplicate music loops after scene transitions.
- Dialogue cues carry character, line ID, start marker, end marker, subtitle text, and localized asset reference. Lip-sync curves are aligned to the same cue.
- If streaming or frame stalls cause a cue to miss its sync window, reschedule from the master clock or fail gracefully; never let dialogue continue over the wrong shot.
- Music and ambience duck under dialogue; accessibility includes subtitles, captioned sound cues, independent mix levels, and mute controls.

### Technical performance and QA gates

- Target 60 fps on agreed high-end target hardware, with scalable presets and stable frame pacing; define lower-tier targets separately before optimization.
- Test at 30/60/120 fps and variable frame times; gameplay movement must remain consistent.
- Test cinematic pause/resume/skip, scene transitions, streaming stalls, audio device changes, and repeated loops.
- Automated character drift checks compare root transforms at shot boundaries and validate contact points.
- Automated audio checks compare cue markers, subtitle markers, and animation event markers to the master scene clock.
- Test keyboard, controller, touch, remapping, reduced motion, color accessibility, subtitles, and audio mix.
- Save checkpoints and unlocks separately from cartridge dock state. Ejecting the cartridge never deletes progress.
- Do not call a gate passed until the actual Unreal build and target-device test evidence exists.

## Originality and release discipline

The title and concept are original. The game borrows only high-level genre inspiration. All final story, dialogue, music, character art, 3D models, environments, animation, and sound must be newly authored or properly licensed. A browser prototype, concept render, or design document must never be represented as a finished Unreal Engine game.
