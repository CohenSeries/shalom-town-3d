# Pie Duo — Cohesive Product & Interaction Standard
Updated: 2026-12-28

Status: design/implementation acceptance standard. This document does not claim that every requirement is already implemented or that any physical device is manufactured or validated.

## 1. Product promise

Pie Duo is one coherent digital platform presented through an interactive 3D two-panel foldable device. Pie OS is the operating environment on those two panels. Cohen Series / Cohen Laban Universe, learning, games, media, workspaces, and digital cartridges are experiences inside Pie OS.

The user should experience one product with one understandable logic—not a collection of unrelated demos.

## 2. Immutable product boundaries

- Exactly two internal display panels. Never add a third, bottom, rear, or exterior glance display.
- Dual mode: two independent workspaces, one per panel.
- Unified mode: one continuous application workspace spans both panels. The hinge seam is respected; critical text, controls, dialogs, and drag targets do not straddle it.
- Focus is a temporary emphasis on one of the same two panels, not another display or a replacement for the saved display mode.
- Orientation, hinge pose, display mode, camera orbit, and zoom are separate state dimensions. Changing one must not silently rewrite another.
- Pie Duo is the parent platform; Pie OS is its operating environment; experiences are applications/cartridges inside Pie OS. Shalom Town is an experience, not the device or OS.
- The Device Lab's 12 simultaneously docked cartridges are a browser-prototype limit, not a physical specification. Other prototypes may have different local limits.

## 3. The user's mental model

The user should always be able to answer five questions without guessing:
1. Where am I? (Home, an app, a cartridge shelf, a workspace, or settings.)
2. What is open? (The active experience and which panel/workspace it occupies.)
3. What can I do next? (One visually primary action, with secondary actions nearby.)
4. What is saved? (Local progress, layout, preferences, and dock inventory are clearly distinguished.)
5. How do I get back? (A consistent Home/Back route that never ejects or deletes content accidentally.)

Use plain language first. Technical labels may appear as supporting detail, not as the only explanation.

## 4. Information architecture

### Pie OS Home
- A calm, recognizable home surface with a clear identity and a single prominent Continue action when a recent experience exists.
- Primary destinations: Home, Explore, Play, Learn, Library, Store, Gallery, and Settings. Avoid duplicate destinations that lead to the same content.
- Search should understand ordinary terms such as “Bible”, “Hebrew”, “game”, “movie”, and “office”.
- Recently used, installed/available, and recommended items must be visually distinct.
- Empty, loading, unavailable, and planned states must explain what is happening and offer a useful next action.

### Experience workspace
- An opened experience remains inside Pie OS; it should not unexpectedly navigate away from the Device Lab shell.
- A persistent, compact way home is available without covering the experience.
- Dual mode supports independent left/right tasks with clear panel identity and focus.
- Unified mode gives one continuous workspace, not two duplicated or disconnected app instances.
- App layout adapts to posture and available space while preserving the user's current task, scroll position, selection, and unsaved work.

### Cartridge library and dock
- Separate the catalogue/library (what the user owns or can access) from the dock (what is currently inserted) and from the active app (what is currently open).
- Every cartridge has a clear name, purpose, category, artwork, status, and available actions.
- Insert, open, select, swap, and eject are distinct actions with clear feedback.
- Ejecting never deletes the cartridge or its progress. Removing an app from Home never silently erases its saved data.
- Each cartridge's progress is namespaced independently from dock inventory, OS settings, and active display selection.
- Multiple docked cartridges remain independently selectable/ejectable within the current prototype limit.
- Unknown or untrusted executable content is not run. Permission scope and data use are explained before an action.

## 5. Two-screen behavior

- Book posture: a natural left/right relationship (for example, browse on one panel and details/content on the other).
- Unified posture: a single continuous canvas across both panels, with hinge-safe layout margins.
- Tabletop/handheld posture: content and controls may be arranged for comfortable use, but remain on the same two panels. Never imply a third screen.
- Portrait/landscape reflow changes geometry, not the user's chosen Dual/Unified mode.
- Moving between postures is continuous: preserve app, route, scroll, cursor/focus, and progress. Avoid reload flashes and sudden content jumps.
- The 3D shell can fold/rotate independently of the legibility and orientation of Pie OS content.
- Provide direct controls for hinge presets and manual movement; avoid gesture-only discovery. Gestures must not conflict with page scrolling or app controls.

## 6. Visual and interaction language

- Exterior: clear/translucent, color-coded Cohen Series finishes; premium transparent/glass-like materials with gold trim. Never substitute opaque navy or opaque color slabs for the translucent shell.
- Screen surfaces: readable first, atmospheric second. Use depth, glass, glow, and motion sparingly behind content rather than over it.
- Keep contrast, text size, focus indicators, and touch targets comfortable on phones and tablets.
- Establish a consistent hierarchy: one primary action, clearly grouped secondary actions, predictable navigation, and consistent icon meanings.
- Controls should have visible idle, hover/focus, pressed, selected, disabled, loading, success, and error states where applicable.
- Haptics are optional feedback, never the only feedback. Respect system/browser support, user settings, and reduced-motion preferences.
- Reduced Motion must remove nonessential animation and parallax without removing essential state feedback.
- Do not autoplay cinematic motion, rotate the device without user intent, or hide controls behind ambiguous gestures.

## 7. State, recovery, and trust

Persist only what is actually supported. Label local/device-only state honestly; do not imply account sync or cloud backup without implementation.
- Preserve the last active experience, display mode, orientation preference, hinge pose, and user-selected workspace when supported.
- Keep cartridge progress independent of insertion/ejection and app navigation.
- Use safe, versioned migrations. A failed migration must preserve a recoverable prior save.
- Confirm destructive actions and make their scope explicit. Eject, close, remove from Home, reset progress, and delete data must never be conflated.
- Provide graceful recovery from a broken cartridge, renderer failure, lost focus, interrupted gesture, or browser refresh.
- Never claim a feature, integration, cloud service, purchase, multiplayer capability, or hardware behavior that has not been implemented and verified.

## 8. Accessibility and performance

- Keyboard, touch, pointer, and supported controller paths should reach the same core actions.
- Visible focus, semantic labels, sensible reading order, and non-color-only status cues are required.
- Text remains legible at phone scale; avoid tiny labels embedded in decorative glass.
- Respect reduced motion and high-contrast/system accessibility preferences where available.
- Use adaptive rendering quality: scale pixel ratio, shadows, and expensive glass effects to device capability; pause nonessential rendering when hidden or settled.
- Avoid frame-rate claims without measurements. Record device, browser, scene, duration, frame-time distribution, and thermal observations for performance acceptance.

## 9. Release gates

A feature is not “done” because a design note or test file exists. Each feature must have:
1. A named implementation path and user-visible behavior.
2. Automated regression coverage for state transitions and core logic.
3. A clean production build.
4. Browser smoke testing on desktop and a narrow mobile viewport.
5. Manual touch/gesture and orientation acceptance on a real phone.
6. Accessibility and reduced-motion review.
7. Honest release notes distinguishing implemented, automated checks passed, manual verification pending, and concept/target.

Physical manufacturing validation is a separate engineering gate requiring controlled CAD revisions, complete exports, collision/hinge/FPC checks, material and containment validation, tolerances, and independent physical testing.

## 10. Definition of a cohesive Pie Duo

The Pie Duo is ready for a user-facing release candidate only when:
- The two-panel architecture is visually and behaviorally consistent everywhere.
- Dual and Unified modes work without losing context or duplicating state.
- Home, search, app launch, back/home, cartridge insert/swap/eject, and recovery feel predictable.
- The same interaction rules apply across learning, play, media, office, gallery, and store experiences.
- No dead-end controls, false affordances, contradictory labels, or fake completion states remain.
- Core tasks can be completed without reading a manual.
- Real-device testing supports every phone/touch/performance claim.

This standard is a quality target and audit checklist, not a statement that all gates have passed.

## 11. Pie OS system settings and device sound

- System sounds are controlled in Pie OS Settings, not hidden in an experience-specific game menu.
- The Pie Duo has an original opening and closing sound identity: a restrained glass-harmonic rise with a soft precision-latch texture on opening, and a warm descending glass tone with a muted closure texture on closing. Do not imitate or sample LG Prada, Apple, Samsung, or another manufacturer's signature.
- Hinge sounds play only when the model crosses the closed/open threshold; continuous slider movement must not chatter or repeatedly trigger sounds.
- Provide system-sound enable/disable, Signature / Quiet / Silent profile, master sound level, and separate open/close previews.
- Preferences persist locally and restore when the Device Lab reloads. Browser audio must begin only after a user gesture; unavailable audio APIs fail quietly and controls remain usable.
- Respect the user's sound choice and reduced-motion settings. Sound is feedback, never a requirement to understand the device state.
- The current browser prototype uses synthesized Web Audio tones/noise. It is not a recorded mechanical hinge sample, final industrial-design sound, or calibrated speaker mix. Final acceptance requires listening tests on real target devices and headphones.
