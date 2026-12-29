# Pie Duo Bible Scroll Reader — Integration Contract

Status: engineering integration contract; not a claim that the reader is implemented.

## Product intent

Replace the current facing-page-first reader experience with a scroll-first, translucent Bible cartridge experience inside Pie OS. Preserve a conventional page/text reading mode as an accessibility and study fallback. The cartridge is software content, not a third display or a physical device requirement.

## Display invariants

- Pie Duo has exactly two display panels.
- Dual mode may show synchronized or complementary content on the two panels.
- Unified mode treats both panels as one continuous reading surface.
- Rotation/orientation changes must reflow the reading surface; they must not create another panel.
- The reader must remain usable on a single ordinary browser viewport as a responsive fallback.

## Reader modes

1. **Scroll mode (primary):** one continuous, vertically navigable scripture column with optional scroll/roller ornamentation. Text remains selectable, searchable, and accessible; visual translucency must never reduce contrast.
2. **Study mode:** verse context with aligned Hebrew, English KJV, and Greek layers where the underlying text and alignment have been verified.
3. **Plain text mode:** high-contrast, conventional reading layout with adjustable type size, line spacing, and column width.
4. **Cartridge shelf:** show installed/available cartridges, selected cartridge, reading progress, and safe eject state. Ejection must preserve progress.

## Scripture integrity

- Never synthesize scripture text or imply that incomplete language alignment is complete.
- Store language text, verse identifiers, source/edition metadata, and alignment confidence separately.
- Render only verified word-level alignments as word-for-word interlinear rows.
- Mark unavailable or unverified language layers clearly; do not silently substitute transliterations or paraphrases.
- KJV wording and punctuation must be traceable to a declared source edition.
- Search and navigation must use stable book/chapter/verse identifiers, not display text.

## Interaction requirements

- Book/chapter/verse navigation and previous/next chapter controls.
- Search across the loaded corpus, with result context.
- Adjustable typography and contrast independent of the glass/translucent visual treatment.
- Keyboard, touch, and screen-reader operation.
- Restore last reading position after refresh, orientation change, cartridge swap, and return from another Pie OS area.
- Avoid trapping users in animation; provide reduced-motion and static modes.

## Architecture boundary

The current repository's deployed app bundle is built output. Do not hand-edit the minified bundle to implement the reader. Locate or restore the maintainable source project and build pipeline first. Then implement the reader as a separately testable module and integrate it through the existing cartridge registry and Pie OS navigation. Keep the existing facing-page reader available until parity and regression tests pass.

## Acceptance test contract

### Display and responsive behavior
- Assert exactly two display panels in all modes.
- Assert no third/bottom display node is created at any viewport size.
- Assert unified mode spans both panels as one continuous logical surface.
- Assert dual mode keeps panel content independently addressable.
- Exercise portrait, landscape, and orientation changes without losing current verse or scroll position.

### Scripture and study behavior
- Assert verse IDs remain stable when switching reader modes.
- Assert word alignment is shown only for verified alignment records.
- Assert missing Hebrew/Greek data is labelled unavailable, never fabricated.
- Assert KJV source/edition metadata is available to the reader.
- Assert search results link to the correct book/chapter/verse and show surrounding context.

### Persistence and accessibility
- Assert reading progress survives refresh and cartridge eject/reinsert.
- Assert text zoom, contrast, keyboard navigation, and reduced-motion settings work.
- Assert scroll mode remains readable when transparency effects are disabled.

### Release gates
1. Source project and reproducible build command identified.
2. Reader module unit tests pass.
3. Display architecture regression tests pass.
4. End-to-end tests pass in dual and unified modes.
5. Independent review finds no fabricated scripture text or unlabelled unverified alignment.
6. Android touch/orientation acceptance is recorded separately from CI.
7. Deploy only after the above gates pass; record the deployed commit and URL.

## Immediate implementation sequence

1. Recover the editable source tree and dependency/build manifests; do not modify generated bundles.
2. Map the existing cartridge registry, reader routes, display-mode state, and persistence store.
3. Build the scroll reader against a small, explicitly licensed/verified sample dataset.
4. Add language-layer alignment schema and provenance checks before importing a full corpus.
5. Integrate with Pie OS and run the acceptance contract above.
