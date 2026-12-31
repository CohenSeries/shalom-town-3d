# GOLD ALONE — Cinematic Production Standard

**Quality target:** premium, emotionally readable, authored 3D adventure cinematics with seamless transitions into interactive play.  
**Runtime baseline:** browser-first Three.js cartridge integrated into Pie OS. An Unreal Engine 5-class cinematic finish is a visual/production target, not a claim that the current project has migrated to Unreal.

## 1. Cinematic grammar

Every chapter uses a deliberate visual sequence:
- Establishing image: location, scale, weather, time, and mood.
- Character introduction: silhouette, readable expression, and motivated movement.
- Story action: the event that changes the player's understanding or objective.
- Player handoff: camera and control return without a teleport or lost input.
- Gameplay punctuation: authored in-world reactions, environmental animation, and sound reinforce objectives.
- Exit image: a memorable composition that leads naturally into the next level.

Do not use a cutscene to explain something the player can discover more powerfully through play. Cinematics must add character, emotion, scale, or a unique visual event.

## 2. Shot specification

Every shot must declare:
- stable shot ID and owning level;
- start and end time on one authoritative sequence clock;
- camera transform, lens / field of view, focus target, and framing intent;
- cut, blend, or authored camera-rail transition;
- character root transforms and animation clip references;
- prop attachment and contact points;
- lighting / weather state;
- dialogue, subtitle, Foley, music, and environmental sound cue IDs;
- skip / pause / resume behavior;
- accessibility alternative for intense camera motion.

Camera movement must be motivated by character action or story. Avoid arbitrary orbit, accidental clipping, abrupt focal-length jumps, and unmotivated shake. Depth of field and motion blur must never hide important gameplay information or subtitles.

## 3. Character continuity and animation

- One canonical rig and identity profile per character.
- Fixed reference pose, bone map, proportions, skin weights, facial rig, and costume attachments.
- Gameplay locomotion and cinematic root motion must use explicit ownership and a measured handoff transform.
- Validate foot plants, hand-to-prop contact, eye-lines, floor contact, and shot-boundary poses.
- Facial animation must communicate the line's intent; lip-sync cues must be tied to dialogue timing.
- No character may pop, drift, change scale, change costume, or teleport at a shot boundary.
- Reuse animation clips only when the action and emotional intent match; do not let repeated idle loops substitute for authored performance.

## 4. Master timeline and sound synchronization

One sequence clock owns:
- camera tracks;
- character animation and facial performance;
- dialogue and lip-sync;
- subtitle and caption visibility;
- Foley and gameplay sound effects;
- score and ambience;
- environmental events, particles, and lighting cues.

Pause, resume, skip, seek, and frame stalls must not cause duplicate dialogue, music loops, or desynchronized subtitles. Music ducks under dialogue. Captions identify meaningful non-speech sounds. Dialogue has subtitle text even when recorded voice is not yet available.

The `cinematic-timeline.mjs` module provides a deterministic, engine-independent contract for validating shot windows and retrieving events between time positions. It is a foundation only; the existing campaign still needs to wire authored timelines into its scene, animation, camera, and audio systems.

## 5. Lighting, environment, and rendering

- Establish a per-level lighting reference: key, fill, rim, practical lights, exposure, color temperature, and weather response.
- Golden Estate: warm practical interiors contrasted with cold blue snow light outside.
- Winterlight districts: layered lanterns, window glow, wet / icy reflections, volumetric atmosphere where performance permits.
- Secret Workshop: motivated work lights, controlled pools of light, readable machinery silhouettes.
- Frozen Wilderness: legible silhouettes, storm visibility rules, and safe path cues.
- Core chamber / Dawn Finale: the Core is the principal motivated light source; color and intensity changes communicate story state.
- Shadows, reflections, particles, and post-processing must be scalable for target hardware. Visual quality cannot come at the expense of stable frame pacing or objective readability.

## 6. Sound and performance

- Original score and original character performances only; use licensed or project-owned recordings.
- Maintain separate master, music, ambience, effects, and dialogue buses.
- Use authored cue IDs and the shared Pie Duo audio/dialogue service.
- Provide subtitles, sound captions, independent volume controls, mute, and voice priority.
- Footsteps, cloth, gadgets, doors, machinery, weather, and impacts need location-aware cues.
- Browser speech synthesis is a temporary fallback, not a substitute for final recorded performances.

## 7. Player handoff and accessibility

- Capture the live gameplay camera and player transform before entering a cinematic.
- Blend to the authored camera using a measured transition; preserve world state and input mapping.
- Return control at a declared handoff marker after restoring the correct camera and input state.
- Skip must land at a valid story state and must not skip required gameplay rewards or corrupt mission flags.
- Pause / resume must hold the entire sequence clock and all synchronized tracks.
- Reduced-motion mode disables or attenuates shake, rapid camera moves, and nonessential motion.
- Subtitles and captions must be readable on either Pie Duo display mode and in unified-wide mode.
- Never place essential UI across the hinge boundary in dual-display mode.

## 8. Per-level acceptance checklist

A level is not “cinematic complete” until all items pass:

- [ ] Opening, midpoint, set-piece, and ending sequences have approved shot lists.
- [ ] Camera framing and focus are reviewed at intended device aspect ratios.
- [ ] No camera / geometry clipping or sudden camera snaps.
- [ ] Character identity and transform continuity pass across every cut and blend.
- [ ] Foot, hand, prop, and floor contacts are reviewed.
- [ ] Dialogue, subtitles, lip-sync, Foley, music, and ambience align to the master clock.
- [ ] Pause, resume, skip, replay, and scene reload work without duplicate cues.
- [ ] Gameplay state and player control hand off correctly.
- [ ] Reduced-motion, captions, subtitles, contrast, and input options pass.
- [ ] Performance is profiled on the agreed target devices.
- [ ] External reviewer signs off on visual storytelling and gameplay clarity.
- [ ] Evidence is attached: build identifier, test output, review notes, and representative captures.

A cinematic may be labelled **blocked**, **in progress**, **review**, or **accepted**. Do not use “perfect”, “finished”, or “passed” without the acceptance evidence above.
