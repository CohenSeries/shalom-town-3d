# Pie Duo Product Consistency Register
Updated: 2026-12-28

This document is the current cross-project product and claims baseline. It supersedes conflicting summaries, stale marketing copy, and older revision notes where they disagree. Historical changelog entries remain historical; they are not current acceptance criteria.

## 1. Product hierarchy — locked
1. **Pie Duo** is the parent digital platform and interactive 3D foldable-device concept.
2. **Pie OS** is the operating environment displayed and operated on Pie Duo.
3. **Cohen Series / Cohen Laban Universe** are first-party learning, play, media, and community experiences that run inside Pie OS.
4. **Digital cartridges** package or launch independent experiences inside Pie OS. A cartridge is not an operating system and is not the Pie Duo platform.
5. **Shalom Town** is an experience/cartridge within this ecosystem, not the name of the Pie Duo hardware or operating system.

The present product is a digital/browser prototype and design concept. Do not describe it as a manufactured, certified, shipping, or production-ready physical PC.

## 2. Display and interaction model — exactly two displays
- Pie Duo has **exactly two internal display panels**. There is no third display, no bottom display, and no separate outer glance/status display in the product architecture.
- **Dual** mode renders two independent workspaces, one on each panel.
- **Unified** mode treats both panels as one continuous full-screen workspace. The application surface spans the combined display area; it must not behave like two disconnected applications. The center hinge is a physical/design seam, not a third panel.
- **Focus** mode may emphasize one of the same two panels; it does not add or imply another display.
- Orientation is separate from display mode. Portrait and landscape may reflow the two panel geometries; orientation must not silently change Dual into Unified or Focus.
- Hinge pose, screen orientation, display mode, device orbit/rotation, and viewport responsiveness are distinct state dimensions. UI labels and saved state must identify them separately.
- The 3D model, UI, screenshots, marketing, and engineering notes must consistently show only these two displays. Do not add a screen below the device or elsewhere on the exterior.

## 3. Cartridge capacity and persistence
- The canonical Pie Duo Device Lab in this repository documents a **12-slot simultaneous dock limit for this browser prototype**.
- The separate Office/Cinema workbench repository has its own **4-slot prototype limit**. These are different applications/prototypes, not competing hardware specifications.
- Neither number is a physical cartridge-bay specification.
- Each cartridge's learning/game progress is stored separately from the Pie OS dock inventory and active display selection. Ejecting a cartridge must not erase its progress.
- Do not claim account sync, cloud persistence, purchases, physical cartridge manufacturing, or production multiplayer unless independently implemented and verified.

## 4. Cohen Series educational content and card system
- The Cohen Series canon uses the seven capsule structure C1–C7, Alef Gate/C0, and a separate Tav Final Gate; obsolete eight-capsule drafts are not current.
- The 88-card framework is a content/design target and must not be described as 88 fully implemented, verified, playable cards unless the complete set is present and tested in the relevant build.
- Keep the educational framework's symbolic and visual rules separate from the current implementation status of any particular cartridge.

## 5. Bible cartridge — content integrity
- A catalogue of 66 Protestant-canon books (39 Old Testament + 27 New Testament) is not the same as a complete, verified verse corpus.
- KJV data-structure/sequence checks establish internal structural integrity only; they do not independently establish textual accuracy, source provenance, Hebrew/Aramaic or Greek completeness, or word-level interlinear alignment.
- Genesis 1:1 Hebrew/KJV and John 1:1 Greek/KJV examples are samples, not proof of a complete interlinear Bible.
- Transliteration, glosses, Strong's links, and token alignment remain subject to independent scholarly review and explicit coverage checks.
- The Office/Cinema workbench reader and the canonical Device Lab Bible reader are separate implementations; describe their content coverage independently.

## 6. Hardware and CAD revision status
- **Revision L is the latest known mechanical reference and supersedes Revision K.** Revision K is historical, not the active baseline.
- Revision L is a parametric concept/assembly study, not a manufacturing release. The known review identified a non-watertight 60-degree pose, a disconnected left leaf, and no exported FPC component. These defects must be resolved before claiming complete or verified CAD exports.
- Earlier Revision K component-mesh checks do not validate Revision L, the hinge mechanism, dynamic flex-cable routing, collision clearance, physical tolerances, or manufacturing readiness.
- A 25 mm FPC clearance study is a study, not proof of a working dynamic cable route.
- The hinge's 0–180-degree motion envelope is a design target; do not call it mechanically verified until stops, bearings/gears, cable motion, collisions, closed-state offsets, and all poses are checked in the same assembly.
- Transparent/translucent shell, sapphire tint, gold trim, holy-water visual motif, and removable cartridges are industrial-design concepts. Holy-water containment/material compatibility and any physical implementation require separate engineering validation.

## 7. Adventure-game implementation status
- The Device Lab's Three.js scene is a 3D visualization of the Pie Duo device and its two displays; it is not a third-person adventure game.
- Shalom Town: Alef–Bet Journey and Shalom Town: Hebrew Grammar Journey are separate playable learning prototypes. Do not describe them as the completed 3D action-adventure.
- Gold Alone is a playable top-down 2D Canvas mechanics prototype. Its 3D third-person production target is not implemented.
- The historical v3.7 Scholar RPG entry describes a design target. The referenced `src/game/rpg/` files were not found on the 2026-12-29 default-branch audit; do not count that changelog as current implementation evidence.
- The current game implementation status and next acceptance gate are recorded in `GAME_IMPLEMENTATION_STATUS.md`.

## 8. Claim language and release gates
Use these labels consistently:
- **Implemented:** present in a named branch/build and supported by code inspection.
- **Automated checks passed:** the named workflow/test passed on the stated commit.
- **Manual verification pending:** real phone, touch, controller, accessibility, performance, or physical tests have not been completed.
- **Concept / target:** proposed design or requirement, not an implemented/validated feature.
- **Manufacturing validated:** use only after independent engineering inspection and documented physical test evidence.

Never infer a passing build, merged PR, deployed site, complete content pack, physical hardware, or agent review from a plan, README claim, open pull request, test file, or workflow definition alone.

## 9. Source-of-truth boundaries
- This repository, `CohenSeries/shalom-town-3d`, is the canonical source for the interactive 3D Device Lab, Pie Duo device behavior, its two-display architecture and modes, and its integrated cartridges.
- `CohenSeries/pie-duo-office-media-space` is a supporting Office/Cinema workbench. Its local implementation limits do not redefine the canonical Device Lab or physical product specification.
- Hardware CAD exports and engineering revisions are separate artifacts; record exact file names, revision identifiers, and validation evidence before treating them as authoritative.
