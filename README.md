# Pie Duo — Cohen Laban Universe inside

Pie Duo is the parent digital platform. Pie OS lives inside it. Cohen Laban Universe and the other Cohen experiences live inside Pie OS as apps and cartridges.

## Play the interactive 3D Pie Duo

**[Enter the 3D Pie Duo Game Room + Gold Alone adventure](https://cohenseries.github.io/shalom-town-3d/pie-duo-room.html)**

This playable Three.js scene includes a futuristic 3D gaming room, a foldable Pie Duo with exactly two displays, a sculpted controller, collectible crystal cartridges and vault cases, plus a third-person Gold Alone adventure slice. Recover five Winterlight shards, avoid roaming sentinels, and reach the golden gate. Keyboard, touch movement, and connected gamepad input are supported. This is an early browser 3D vertical slice, not a finished console-grade release or physical hardware validation.


**[Open the Pie Duo 3D Device Lab](https://cohenseries.github.io/shalom-town-3d/duo-lab/)**

The Device Lab is a separate, safe-to-test interactive 3D prototype. It includes:
- A foldable two-panel Pie Duo model with a gold hinge and translucent color finishes.
- Dual display mode (two independent workspaces).
- Unified display mode (one continuous workspace spanning both panels).
- Focus mode, hinge-angle control, orbit/zoom, and landscape/portrait/tabletop presentation.
- Local cartridge loading for Cohen Laban Universe, Cohen Series, Cluster Dual, Bible Library, Ren Hebrew Academy, Theater, Storehouse, Alef–Bet, and Hebrew Grammar.

The embedded cartridge workspace and cartridge actions in the Device Lab are a local prototype only. They do not imply accounts, cloud sync, purchases, physical cartridges, or a finished production service.

**Pie Office** is now a first-class Pie OS cartridge available from the Device Lab shelf. It provides a local-first document editor with autosave, separate quick notes, a task checklist, and plain-text document export. Its data stays in the current browser profile; cloud sync, shared editing, and account storage are not enabled.

## Two separate Shalom Town cartridges

Shalom Town is split into two independently playable learning cartridges, each with its own local progress storage:

1. **[Shalom Town: Alef–Bet Journey](https://cohenseries.github.io/shalom-town-3d/shalom-town-alef-bet.html)** — a 22-letter recognition journey covering letter names, forms, sounds, traditional significance, and earned letter companions.
2. **[Shalom Town: Hebrew Grammar Journey](https://cohenseries.github.io/shalom-town-3d/shalom-town-hebrew-grammar.html)** — a separate six-mission introduction to vocabulary, roots, prefixes, suffixes, verb forms, and sentence comprehension.

These are separate digital experiences/cartridges, not two chapters sharing one save. Each has a distinct progress key and reset control. These are playable learning prototypes; they are not yet the full 3D action-adventure production.

## Adventure-game implementation status

The Device Lab is a 3D interactive model of the Pie Duo device, not a 3D adventure game. Shalom Town: Alef–Bet Journey and Hebrew Grammar Journey are separate playable learning prototypes. Gold Alone is currently a top-down 2D Canvas mechanics prototype. The historical Scholar RPG design entry is not proof of a current third-person game implementation. A true 3D adventure runtime with a player character, animated rig, third-person camera, collision, interactions, mission logic, and persistent progress remains a development target. See [the implementation status and acceptance gates](GAME_IMPLEMENTATION_STATUS.md).

[Open the existing Shalom Town 3D / Pie Duo application](https://cohenseries.github.io/shalom-town-3d/)

## Product architecture

1. **Pie Duo** — parent digital platform and interactive 3D device.
2. **Pie OS** — operating system rendered on the device displays.
3. **Pie experiences** — apps, games, learning spaces, media, and workspaces.
4. **Cartridges** — the install/load/eject metaphor for experiences; removing one must not erase saved progress.

Motto: **Be a light. Be saved.**

## Integrated cartridge behavior

The Device Lab is the canonical interactive Pie Duo entry point. Its Pie OS cartridge shelf supports up to 12 simultaneously docked experiences in this browser prototype. Each inserted experience remains visible as a tab, can be selected independently, and has its own eject action. Ejecting first protrudes the selected tab; users can drag it back to the shelf or confirm removal. The removed experience remains available on the shelf for reinsertion, and its local progress is stored separately from the dock state.

Learning content belongs to its cartridge; Pie OS supplies the launcher, display modes, navigation, and shared device shell. Alef–Bet, Hebrew Grammar, and Cluster Dual open inside the Pie OS application workspace rather than navigating away from Device Lab. Use **Pie OS Home** to close the running cartridge without ejecting it. Learning progress remains in each cartridge's own local storage; the dock inventory and active/display selections are stored separately. Other catalog entries without a dedicated playable app currently open a clearly labelled prototype placeholder rather than claiming a finished experience.

Cluster Dual now includes a holographic dimensional card arena, live player/rival card display, three rival challenge levels (Story, Strategist, Master), and a local two-player pass-and-play mode. In local mode each player receives a fresh four-card hand from the shared 88-card pool without same-round duplicate cards; Player 1's choice stays concealed until Player 2 chooses, Alef Trump/Reset rules apply symmetrically, and scores are tracked separately. Its round resolver has explicit tests for Alef/Tav cancellation, Alef Trump/Reset, Tav Final Gate, facet precedence, and number tie-breaks. The 3D treatment is a browser UI effect; it is not a claim of a finished console-grade game engine or online multiplayer.

Cluster Dual is available as a Pie OS cartridge. Its in-experience **Eject cartridge** control returns to the Device Lab and identifies the Cluster Dual tab for removal. The cartridge magazine and game progress are local to this browser; this does not imply account sync or production multiplayer.

Bible Library now opens the existing reader inside Pie OS through the `#/pie/bible` route. This integrates the current reader; it does not complete the scroll-first visual redesign. The current facing-page presentation still needs to be replaced by the translucent, readable scroll experience, and Hebrew/Greek token alignment must not be described as fully verified until its coverage and alignment checks are complete.

The twelve-slot capacity is a current software prototype limit, not a physical hardware specification. Touch, keyboard, gamepad, reduced-motion, and real-device behavior still require manual acceptance testing.

The cartridge shelf's featured item is a shelf-highlight state, not a third display or a separate device screen. Pie Duo itself always has exactly two internal displays: Dual mode uses two independent workspaces; Unified mode uses one continuous workspace across both.
