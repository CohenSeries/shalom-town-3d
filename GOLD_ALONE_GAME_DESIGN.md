# GOLD ALONE — Pie Duo Game Cartridge

**Status:** Playable browser-based third-person 3D campaign prototype (prototype 0.5) in `gold-alone-campaign.html`; three authored missions; Three.js/WebGL world and a separate tactical map on Pie Duo's second display.  
**Not yet:** Unreal Engine production, final 3D assets, cinematic voice acting, console release, or production QA.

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

## Playable campaign prototype 0.4

The Pie OS cartridge route opens `gold-alone-campaign.html`, a third-person 3D campaign prototype:
- Three connected, authored missions: **The Last Light** (penthouse exploration and three power cells), **City Above** (skybridge relay activation under pursuit), and **The Golden Hour** (Core chamber shield puzzle and foreman encounter).
- Third-person player character built from procedural 3D meshes, animated locomotion, camera-follow, pointer-drag orbit, and keyboard/touch movement.
- Distinct environments with room-scale architecture, glass, lighting, snow particles, relay pylons, Core chamber landmarks and collectible objectives.
- Enemy pursuit behavior; three non-lethal gadgets (Foam Burst, Holo-Decoy, Glitter Slide); objective gates, safe-room recovery, score, and campaign unlock persistence.
- Optional hoverboard ride mode with a visible 3D board, hover animation, faster travel, and a Shift speed burst; toggle from the field-kit control or press H.
- Winterlight District free-roam slice, available from the title screen independently of campaign unlocks; includes an open walkable street/plaza block, storefronts, festival decor, three interactable landmark beacons, two named NPCs with proximity dialogue, and district-scale map bounds.
- Pie Duo dual-display mode: the main display hosts the 3D world and the second display shows a live tactical map. Unified-wide mode expands the game view across the same two-display workspace.
- Local browser progress only. No account, cloud sync, multiplayer, Unreal assets, final rigged character, production navmesh, or cinematic voice acting is claimed.
- This is a playable campaign prototype, not yet a production-ready console game. Real-device performance, accessibility, collision/navigation polish, art direction review and external playtesting remain acceptance gates.

## Experience direction: a world worth wandering

Gold Alone should feel like stepping into a playful, cinematic holiday adventure—not simply entering a sequence of defense arenas. The signature tone is clever, mischievous, warm-hearted home-defense comedy: cozy rooms, surprising hiding places, improvised harmless pranks, expressive reactions, collectible inventions, and a story that grows beyond the home.

The long-form RPG direction is a connected, free-roam Meridian City with the penthouse as a safe home base. Players can explore at their own pace, discover side missions and neighborhood characters, collect blueprints and keepsakes, customize gadgets, and return to the main story when ready. The hoverboard is a traversal option, not a mandatory vehicle; walking, jumping, and exploration remain fully playable. The browser prototype now includes a first bounded free-roam neighborhood slice, Winterlight District: an open street/plaza layout, four storefront blocks, a small winter-market gathering point, three landmark light beacons, a district map view, and a separate free-roam entry from the campaign title screen. The three-beacon activity is an initial exploration task, and two named neighborhood NPCs (Mira and Jun) now provide short, repeatable dialogue hints through proximity interaction. This is a first conversation prototype, not yet a branching dialogue, quest journal, or persistent relationship system. A seamless connected city, character customization, and deeper narrative chapters remain future production work.

Mission design should mix story beats with playful sandbox opportunities: scout a room, spot environmental clues, gather harmless prank components, choose a route, set up a clever distraction, and improvise when a plan goes hilariously wrong. The player should feel resourceful and adventurous, not trapped in a combat loop.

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
- Automated checks compare cue start/end against animation and subtitle markers; manual review checks perceived sync on target devices.
- Music and ambience duck under dialogue; accessibility includes subtitles, captioned sound cues, independent mix levels, and mute controls.

## Technical performance and QA gates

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
