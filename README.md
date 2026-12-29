# Pie Duo — Cohen Laban Universe inside

Pie Duo is the parent digital platform. Pie OS lives inside it. Cohen Laban Universe and the other Cohen experiences live inside Pie OS as apps and cartridges.

## Play the interactive 3D Pie Duo

**[Open the Pie Duo 3D Device Lab](https://cohenseries.github.io/shalom-town-3d/duo-lab/)**

The Device Lab is a 3D interactive model of the Pie Duo device, not a 3D adventure game. It is a separate, safe-to-test interactive 3D prototype. It includes:
- A foldable two-panel Pie Duo model with a gold hinge and translucent color finishes.
- Dual display mode (two independent workspaces).
- Unified display mode (one continuous workspace spanning both panels).
- Focus mode, hinge-angle control, orbit/zoom, and landscape/portrait/tabletop presentation.
- Local cartridge loading for all 11 registered experiences, including dedicated Cohen Laban Universe and Cohen Series hubs, Alef–Bet Journey, and Hebrew Grammar Journey.

The embedded cartridge workspace and cartridge actions in the Device Lab are a local prototype only. They do not imply accounts, cloud sync, purchases, physical cartridges, or a finished production service.

**Pie Office** is now a first-class Pie OS cartridge available from the Device Lab shelf. It provides a local-first document editor with autosave, separate quick notes, a task checklist, and plain-text document export. Its data stays in the current browser profile; cloud sync, shared editing, and account storage are not enabled.

## Two separate Shalom Town cartridges

Shalom Town is split into two independently playable learning cartridges, each with its own local progress storage:

1. **[Shalom Town: Alef–Bet Journey](https://cohenseries.github.io/shalom-town-3d/shalom-town-alef-bet.html)** — a 22-letter recognition journey covering letter names, forms, sounds, traditional significance, and earned letter companions.
2. **[Shalom Town: Hebrew Grammar Journey](https://cohenseries.github.io/shalom-town-3d/shalom-town-hebrew-grammar.html)** — a separate six-mission introduction to vocabulary, roots, prefixes, suffixes, verb forms, and sentence comprehension.

These are separate digital experiences/cartridges, not two chapters sharing one save. Each has a distinct progress key and reset control. These are playable learning prototypes, not yet the full 3D action-adventure production. Any remaining flat or partially 3D presentation is transitional and must be migrated to the global Shalom Town 3D world contract.

## Adventure-game implementation status

The Device Lab currently demonstrates the 3D Pie Duo device and its controls; it does not yet demonstrate that every cartridge and OS surface has been converted to the required fully spatial 3D experience. Shalom Town: Alef–Bet Journey and Hebrew Grammar Journey are separate playable learning prototypes. Gold Alone now has a playable third-person 3D Three.js/WebGL campaign prototype with three authored missions and a second-display tactical map. The older Scholar RPG design entry remains historical reference only. Production character rigging, robust collision/navigation, authored cinematics, and real-device performance validation remain development targets. See [the implementation status and acceptance gates](GAME_IMPLEMENTATION_STATUS.md).

[Open the existing Shalom Town 3D / Pie Duo application](https://cohenseries.github.io/shalom-town-3d/)

## Global 3D world contract — canonical design correction

**Everything in the Pie Duo ecosystem is 3D, using Shalom Town as the visual and interaction source of truth.** This applies to the device, Pie OS, system navigation, settings, cartridge shelf, app launchers, workspaces, Bible, Cohen Series, learning journeys, games, Academy, Theater, Storehouse, and every future experience. Shalom Town is not merely a 3D background behind conventional 2D applications.

### Required experience behavior
- Every experience is a navigable, spatial 3D environment or a 3D object/interface that belongs naturally inside that environment.
- Menus, panels, controls, cards, shelves, books, pages, maps, windows, and system settings must be presented as intentional 3D/spatial elements with depth, placement, lighting, materials, and coherent interaction—not as unrelated flat web-app screens.
- Text and learning content may use clean, readable typography on surfaces within the 3D world. Readability and accessibility are mandatory; 3D must not make content difficult to use.
- All experiences share Shalom Town's world-building, material language, lighting, proportions, motion, sound character, and interaction grammar. No unrelated generic app templates or disconnected visual themes.
- The Pie Duo remains exactly a two-display device. Its two displays support independent workspaces and one continuous unified workspace; no third or bottom display may be introduced.
- Cartridges are spatial 3D objects in the shared environment. Loading, selecting, saving, and ejecting them must preserve independent progress.
- Responsive layouts may adapt to screen size and input method, but they must remain presentations of the same 3D world rather than switching to an unrelated flat interface.

### Implementation truth and migration rule
This is the product-wide acceptance target, not a claim that every existing prototype already meets it. Existing flat or partially 3D screens are transitional implementation gaps. Convert them experience by experience into the shared Shalom Town 3D system, preserve working functionality and saved progress, and record what is genuinely complete. Do not label a screen or experience fully 3D until its actual rendered experience and interactions have been inspected and tested.

## Product architecture

1. **Pie Duo** — parent digital platform and interactive 3D device.
2. **Pie OS** — operating system rendered on the device displays.
3. **Pie experiences** — apps, games, learning spaces, media, and workspaces.
4. **Cartridges** — the install/load/eject metaphor for experiences; removing one must not erase saved progress.

Motto: **Be a light. Be saved.**

## Integrated cartridge behavior

The Device Lab is the canonical interactive Pie Duo entry point. Its Pie OS cartridge shelf supports up to 12 simultaneously docked experiences in this browser prototype. Each inserted experience remains visible as a tab, can be selected independently, and has its own eject action. Ejecting first protrudes the selected tab; users can drag it back to the shelf or confirm removal. The removed experience remains available on the shelf for reinsertion, and its local progress is stored separately from the dock state.

Learning content belongs to its cartridge and must render as a native spatial 3D experience inside the shared Shalom Town environment; Pie OS supplies the 3D launcher, spatial navigation, display modes, and shared device shell. Alef–Bet, Hebrew Grammar, and Cluster Dual open inside the Pie OS application workspace rather than navigating away from Device Lab. Use **Pie OS Home** to close the running cartridge without ejecting it. Learning progress remains in each cartridge's own local storage; the dock inventory and active/display selections are stored separately. The shelf exposes all 11 registered experiences. Universe and Cohen Series now open dedicated hubs; the Alef–Bet, Grammar, Cluster Dual, Bible Library, Gold Alone and Pie Office entries have their own launch routes. Ren Hebrew Academy, Theater and Storehouse remain clearly labelled prototype placeholders until their dedicated experiences are built.

Cluster Dual now includes a holographic dimensional card arena, live player/rival card display, three rival challenge levels (Story, Strategist, Master), and a local two-player pass-and-play mode. In local mode each player receives a fresh four-card hand from the shared 88-card pool without same-round duplicate cards; Player 1's choice stays concealed until Player 2 chooses, Alef Trump/Reset rules apply symmetrically, and scores are tracked separately. Its round resolver has explicit tests for Alef/Tav cancellation, Alef Trump/Reset, Tav Final Gate, facet precedence, and number tie-breaks. The arena currently uses browser-rendered 3D presentation within a prototype; it is not a claim of a finished console-grade game engine or online multiplayer. Its remaining interface and gameplay surfaces must still comply with the global Shalom Town 3D world contract.

Cluster Dual is available as a Pie OS cartridge. Its in-experience **Eject cartridge** control returns to the Device Lab and identifies the Cluster Dual tab for removal. The cartridge magazine and game progress are local to this browser; this does not imply account sync or production multiplayer.

Bible Library now opens the existing reader inside Pie OS through the `#/pie/bible` route. This integrates the current reader; it does not complete the scroll-first visual redesign. The current facing-page presentation still needs to be replaced by the translucent, readable scroll experience, and Hebrew/Greek token alignment must not be described as fully verified until its coverage and alignment checks are complete.

The twelve-slot capacity is a current software prototype limit, not a physical hardware specification. Touch, keyboard, gamepad, reduced-motion, and real-device behavior still require manual acceptance testing.

The cartridge shelf's featured item is a shelf-highlight state, not a third display or a separate device screen. Pie Duo itself always has exactly two internal displays: Dual mode uses two independent workspaces; Unified mode uses one continuous workspace across both.

## Pie Duo dialogue and audio engine

Gold Alone now imports the shared `pie-duo-audio-dialogue.js` engine. It provides a single master mix graph with independent master, music, ambience, sound-effects and voice buses; master-time dialogue cue scheduling; subtitle-first captions with screen-reader announcements; browser speech synthesis as an explicitly device-generated voice fallback; voice-priority interruption; music ducking under speech; pause/resume and tab-visibility handling; and independent bus-volume controls. Original procedural tone cues and a restrained synthesized ambient pad are used instead of copied music or unlicensed recordings.

The campaign starts audio only after a user gesture, exposes master sound and subtitle controls, and adds independent mix sliders. Browser speech voices and audio-device behavior vary by platform. This is an integrated browser audio implementation, not studio-recorded character performances, a localized dialogue library, or a production cinematic sound mix. Recorded voice acting, authored Foley/music stems, lip-sync assets, and target-device listening tests remain production gates.
