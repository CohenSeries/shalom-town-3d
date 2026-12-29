# Pie Duo cartridge architecture contract

Status: implementation contract for the current browser prototype. This document does not certify production readiness or physical hardware.

## Product hierarchy

- **Pie Duo** is the parent digital 3D platform and device experience.
- **Pie OS** is the operating system rendered inside Pie Duo's displays.
- **Pie Experiences** are applications, games, learning environments, media, and workspaces managed by Pie OS.
- **Cartridges** are collectible, insertable experience packages and the user-facing metaphor for adding/loading an experience. The current Device Lab simulates this lifecycle in browser software.

Cohen Laban Universe is one Pie Experience inside Pie OS. It is not the parent platform.

## Canonical registry

`PIE_CARTRIDGE_REGISTRY.json` is the canonical list of cartridge identifiers, categories, routes, progress-key declarations, and implementation status. Do not add a cartridge only to a screen label: register it first, then implement its launch target and persistence behavior.

The Device Lab currently enforces **12 simultaneously docked experiences** in its local browser prototype. This is a software limit, not a physical slot count or a manufacturing specification. The physical design remains expandable and must not be constrained by this prototype value. The cartridge shelf and the on-device Pie OS Home screens in Dual and Unified modes must expose the same 11 available registry entries, in the same order, from one shared screen-tile list. Touch hit targets must use that same list and the same row/column geometry; a tile that looks tappable must launch its matching cartridge.

## Separate state domains

1. **Catalogue** — all experiences known to Pie OS.
2. **Installed / app drawer** — experiences available from the OS home. Ejecting must not silently uninstall.
3. **Docked cartridges** — experiences currently inserted in the simulated magazine; several can remain docked simultaneously.
4. **Active experience** — the one currently receiving the launch/open action.
5. **Showcase** — the cartridge visually featured in the dock rail; changing it must not change the active app.
6. **Experience progress** — saved independently by each experience and never owned by the dock state.

These state domains must not be collapsed into a single selected-cartridge variable.

## Lifecycle

`available → inserted → active → eject-pending → ejected`

- Insert/select: add a registered cartridge to the dock and make it active.
- Activate: select a docked cartridge without disturbing other docked cartridges.
- Showcase: change only the featured display item.
- Eject: request ejection, then confirm removal or cancel. Ejection removes the cartridge from the dock only.
- Reinsert: restore the cartridge from the catalogue; its app installation and progress remain intact.
- Swap: allow the user to activate another docked cartridge without deleting or resetting the previous experience.

The current UI's protrude-then-confirm/drag-back interaction is retained. Unknown IDs must be rejected. Capacity overflow must show a clear message and leave state unchanged.

## Current implementation inventory

The registry marks each entry honestly:
- `integrated-route`: the Device Lab has a concrete route to an existing experience.
- `reader-integration-required`: a substantial reader exists elsewhere in the application, but Device Lab launch integration is not yet wired and must be tested before claiming completion.
- `shell-placeholder`: the cartridge is listed and can participate in the dock prototype, but its full experience is not yet integrated.
- `planned`: not currently loadable.

The Bible Library cartridge is now wired to the existing reader through the Pie OS route `../#/pie/bible`, preserving the existing 12 data volumes and reading/bookmark storage. This is a reader integration, not completion of the scroll-first visual redesign. The translucent scroll surface, typography, source coverage, word alignment, Unicode and RTL behavior remain separate release gates. Do not replace verified source text with generated scripture or mark the redesigned Bible complete until those checks pass.

## Security, privacy, and persistence

- Only registered first-party experiences may launch in this prototype.
- Never execute arbitrary code supplied by a cartridge identifier, URL, or imported file.
- Request permissions at the point of use and explain them in plain language.
- Local browser storage must be described as local-only; do not imply account sync, cloud backup, commerce, or physical cartridge functionality unless implemented and verified.
- Ejection and app removal are distinct actions. Neither may erase progress without a separate, explicit reset/delete action.
- Dataset updates must not overwrite user annotations or reading state.

## Display and interaction contract

- Dual mode: two independently usable workspaces.
- Unified mode: one continuous workspace spanning both panels.
- Focus mode: one active pane.
- Landscape, portrait and tabletop orientations remain available.
- Hinge movement and device rotation must not corrupt active app state or text layout.
- Cartridge insertion, activation, showcase selection and ejection must be operable by touch and keyboard, with visible focus and screen-reader status.
- Reduced-motion mode must avoid required animated transitions.

## Release gates

1. Registry and UI identifiers agree; no duplicate or unknown IDs.
2. Capacity and user-facing copy agree.
3. All registered experiences open their actual route or are visibly marked as placeholders.
4. Dock, active app, showcase, app drawer and progress are independently persisted as appropriate.
5. Eject/reinsert and switching preserve each experience's progress.
6. Dual, unified, focus, portrait, landscape and tabletop modes preserve app state.
7. Bible source volumes, coverage, token alignment, Hebrew/Greek shaping and RTL behavior are validated independently.
8. Run automated checks, then manual mobile/tablet/dual-display acceptance and independent review.

A passing registry test is not proof of full application functionality. Release status must be based on actual build, runtime, data and device tests.
