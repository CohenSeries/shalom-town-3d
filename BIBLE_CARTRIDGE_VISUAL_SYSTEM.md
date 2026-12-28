# The Living Glass Bible — Visual System
Version: 1.0 · Status: design direction and acceptance contract; not yet implemented in the reader

## Product promise
A translucent, color-coded Bible that makes people stop and look twice, then invites them to open it and read comfortably. The Bible is the product; the visual technology serves the text.

## Signature experience
1. Shelf: a collectible jewel-like cartridge appears with its title, edition, and completion/progress details.
2. Reveal: opening the cartridge reveals a luminous book object, not a generic app tile.
3. Unfold: the Pie Duo's two display panels open into a two-page book spread with a controlled hinge-like motion.
4. Read: translucent pages settle into a stable reading plane with high-contrast scripture.
5. Study: the second panel can host notes, cross references, and source-backed lexical detail; the reader can switch to a unified continuous spread.
6. Return: closing the book returns to the cartridge experience. Ejecting it never erases the reader's saved position or annotations.

## Material language
- Page body: softly frosted, translucent glass-like material with a stable neutral text plane.
- Page edge: thin, book-specific translucent tint; subtle internal light, never a neon border.
- Page stack: visible layered depth and fine edge separation.
- Cover: premium clear or tinted glass-like cover with restrained gold title treatment.
- Hardware cues: precise seams, polished chamfers, soft reflections, no oversized screws or fake mechanical clutter.
- Text: neutral high-contrast ink; scripture is never rendered as low-opacity glass lettering.
- Motion: smooth, deliberate opening and page turns; no motion behind the reading line.

## 66-book color identity
Every book receives a stable tint token. Color should be coordinated by testament and family while remaining individually distinguishable. Each book is also named in text and may use a small non-color marker. A color registry must live in source data rather than being duplicated across components.

## Edition families
- Crystal: clear/frosted glass, warm gold title, clear page edges.
- Prismatic: restrained spectral edge light and fine holographic details.
- Emerald: rich translucent green cartridge shell and subtle green edge identity.
- Royal: translucent amethyst shell and restrained gold title details.

These are future digital edition themes, not proof of physical manufacturing or inventory.

## Reading and study layouts
- Dual: left panel is scripture; right panel is notes, cross references, or verified original-language study.
- Unified: a continuous reading surface spans both panels.
- Portrait: single-column scripture with study details in a bottom sheet.
- Focus: scripture only, with controls minimized.
- Accessibility: plain high-contrast surface, adjustable type and spacing, keyboard/screen-reader support, reduced motion, and instant page turns.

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
4. Add translucent page materials and edge depth behind feature flags.
5. Add book opening/page-turn motion with reduced-motion and instant-turn fallbacks.
6. Verify dual, unified, portrait, and focus modes on real viewport sizes.
7. Integrate cartridge shelf/open/eject transitions without coupling saved reading state to cartridge presence.

## Done means
The experience is visually distinctive, but scripture remains the clearest element on screen. Every mode is navigable, all visible text is source-backed, and the acceptance tests pass on supported layouts. A render or mockup alone does not satisfy this definition.
