# The Living Glass Bible — Visual System
Version: 1.1 · Status: design direction and acceptance contract; not yet implemented in the reader

## Product promise
A translucent, color-coded Bible scroll experience that makes people stop and look twice, then invites them to read comfortably for hours. The scroll is the product; the visual technology serves the scripture.

## Signature experience — scroll first
1. Shelf: a collectible jewel-like cartridge appears with its title, edition, and reading progress.
2. Reveal: opening the cartridge reveals a luminous scroll assembly, not a generic app tile or a book.
3. Unroll: one or two refined rollers reveal a broad, translucent parchment-glass reading surface.
4. Read: the scroll settles into a stable plane. Scripture is crisp, opaque, high contrast, and immediately readable.
5. Study: a companion panel can show verified Hebrew/Greek alignment, notes, cross references, and lexical detail; alternatively the scroll spans both displays.
6. Navigate: readers can roll/unroll, move through the text, zoom, jump directly to book/chapter/verse, or switch to a static reading view.
7. Return: closing the experience returns to the cartridge shelf. Ejecting it never erases saved position or annotations.

## Readability is a release gate
- Scripture must be the highest-clarity element in the interface. No reflections, animation, glow, texture, or translucent text may reduce legibility.
- Use a neutral, high-contrast text plane over the translucent material. Text itself is never low-opacity.
- Offer adjustable type size, line spacing, paragraph/verse spacing, margins, and a plain high-contrast mode.
- Keep line lengths comfortable; do not scale text down to fit a panoramic scroll. On narrow screens use a single reading column.
- Keep book/chapter/verse references visible and verse boundaries clear.
- Hebrew and Greek must use suitable fonts, correct shaping, diacritics, and bidi isolation. Never use decorative fonts for scripture.
- Provide a static-scroll mode, reduced motion, keyboard access, screen-reader labels, and touch-friendly controls.
- Test readability at phone width, tablet, desktop, dual-screen, unified-wide, and portrait orientations, in bright and dim environments.
- Decorative color coding must always be accompanied by the written book name and another navigation cue.

## 66-book color identity
Every book receives a stable tint token. Color should be coordinated by testament and family while remaining individually distinguishable. Each book is also named in text and may use a small non-color marker. A color registry must live in source data rather than being duplicated across components.

## Edition families
- Crystal: clear/frosted glass, warm gold title, clear scroll edges.
- Prismatic: restrained spectral edge light and fine holographic details.
- Emerald: rich translucent green cartridge shell and subtle green edge identity.
- Royal: translucent amethyst shell and restrained gold title details.

These are future digital edition themes, not proof of physical manufacturing or inventory.

## Reading and study layouts
- Dual: left panel is scripture; right panel is notes, cross references, or verified original-language study.
- Unified: a continuous reading surface spans both panels.
- Portrait: single-column scripture with study details in a bottom sheet.
- Focus: scripture only, with controls minimized.
- Accessibility: plain high-contrast surface, adjustable type and spacing, keyboard/screen-reader support, reduced motion, and static-scroll fallback.

## Content integrity
- KJV 1769 remains the primary English reading layer as described in the repository notice.
- Hebrew and Greek layers appear only where the licensed source data and alignment are verified.
- Strong's identifiers and lexical fields retain their source provenance.
- The 1611 layer remains unavailable until verified source material and rights review are complete.
- Never invent a verse, translation, Hebrew/Greek form, gloss, or alignment to fill a gap.

## Build order
1. Validate the 12 compressed data volumes and publish a coverage report.
2. Capture current reader behavior in automated tests before visual changes.
3. Add the book color registry and neutral high-contrast text plane.
4. Add translucent scroll materials and roller detailing behind feature flags.
5. Add scroll reveal/reposition motion with reduced-motion and static-scroll fallbacks.
6. Verify dual, unified, portrait, and focus modes on real viewport sizes.
7. Integrate cartridge shelf/open/eject transitions without coupling saved reading state to cartridge presence.

## Done means
The experience is visually distinctive, but scripture remains the clearest element on screen. Every mode is navigable, all visible text is source-backed, and the acceptance tests pass on supported layouts. A render or mockup alone does not satisfy this definition.
