# Bible Cartridge — Product & Engineering Specification
Version: 0.2 · Status: implementation contract, not a claim of completed features

## Product placement
- Pie Duo is the parent digital platform.
- Pie OS owns cartridge discovery, insertion/loading, opening, swapping, ejection, and app permissions.
- Bible Library is an independent Pie Experience delivered by the Bible Cartridge.
- Cohen Series remains a separate experience inside Pie OS; it may link to Hebrew learning resources without taking ownership of Bible reading progress.

## Experience promise
A beautiful, legible, study-first digital Bible presented as collectible translucent scrolls. Scrolls—not books, page stacks, or facing pages—are the primary reading metaphor. The visual treatment must never reduce scripture readability or imply that decorative animation is scripture content.

## Canonical content scope
- Canon: 66-book Protestant Bible, with an explicit Old Testament / New Testament boundary and canonical book order.
- Primary English reading text: KJV 1769 standard text, with source, edition, provenance, and license metadata recorded per dataset.
- Original-language layers: Hebrew for Old Testament and Greek for New Testament only where a verified, licensed source is available. Preserve source morphology/Strong's identifiers when supplied; never synthesize missing words or silently align uncertain tokens.
- 1611 KJV: disabled/labelled unavailable until a verified source and rights review are completed.
- Apocrypha/deuterocanonical books: not included in the 66-book default canon; future optional collection only if separately specified.
- Every displayed verse must retain a stable book/chapter/verse reference and dataset version.

## Reader modes
1. Read — uncluttered page, adjustable type, previous/next chapter, chapter and book navigation.
2. Study — parallel English / Hebrew / Greek columns or synchronized verse rows; tap a word for lexical detail.
3. Compare — two or more verified translations/editions side by side; never label an unavailable text as a translation.
4. Listen — reserved until licensed audio is supplied; no generated narration presented as an authorized recording.
5. Presentation — clean, large-type, dual-screen teaching view.

## Scroll-first translucent design (authoritative)
- The primary reader is a translucent scroll, not a book, page stack, or facing-page layout.
- Scripture rests on a stable, high-contrast reading plane over a softly translucent parchment-glass surface. The material may glow at its edges; text itself stays crisp, opaque, and readable.
- The scroll may be revealed from one or two refined rollers. Rollers are visual framing and navigation affordances, never obstacles over text.
- Horizontal unfolding/rolling reveals scripture in stable reading columns. Text must not stretch, warp, blur, or reflow unpredictably during motion.
- Provide explicit controls for unroll/roll, scroll position, zoom, book/chapter/verse jump, and continuous reading. Users must also be able to stop motion and read a static scroll.
- Keep a persistent reference label visible (book, chapter, verse range) and provide clear boundaries between verses.
- Read mode prioritizes large comfortable type, line length, spacing, and contrast. Study mode may show synchronized English/Hebrew/Greek rows or columns only where source coverage is verified.
- Dual-screen mode: the scroll may span both screens, or one screen may hold scripture while the other holds study tools. Unified mode: one continuous wide scroll. Portrait mode: a legible single-column viewport with simple scroll controls; do not force tiny panoramic text.
- Reduced-motion and no-animation modes are required. Motion and reflections must never pass over active reading lines.
- Color-coded book identity remains visible in labels/tabs, but color is never the sole identifier.

## Retired book-page concept (not the primary reader)
- Facing pages, page stacks, scroll movement, and book-spine metaphors are superseded for the main Bible reading experience. They may exist only as optional archival/alternate presentation experiments and must not be the default.

## Legacy translucent book design (reference only)
- Each Bible book receives a distinct, consistent translucent page tint. Use a restrained palette tested for contrast; color is navigation metadata, never the only means of identification.
- Pages remain opaque enough behind text to maintain WCAG AA contrast in light and dark environments.
- Use a frosted-glass page surface, subtle edge tint, restrained gold navigation accents, and a readable high-contrast text layer.
- Page-turn animation may use a fold/hinge transition inspired by the Pie Duo's dual-panel motion. Provide reduced-motion and instant-turn options.
- No parallax, glow, texture, or animation may pass behind glyphs at a level that harms legibility.
- Dual-screen mode: left page is reading context; right page is notes, lexical detail, cross references, or a second verified text. Unified mode: one continuous reading surface. Portrait mode: one-column reading with a bottom sheet for study details.

## Navigation and persistence
- Browse by testament, book, chapter, and verse.
- Search exact phrase and reference; advanced search must disclose which text layers are indexed.
- Bookmarks, highlights, notes, reading position, recent passages, font settings, and display preferences persist independently of cartridge dock state.
- Ejecting or swapping the cartridge never deletes reading data.
- Initial prototype storage is local to the browser/device. Do not imply cloud sync, account backup, or cross-device sync until implemented and tested.
- Export/import backup must be an explicit, user-initiated feature with a clear format and privacy notice.

## Word-study contract
Each lexical detail panel may show only source-backed fields: lemma, transliteration, morphology, Strong's number, gloss/definition, and source citation. Unknown fields are omitted or marked unavailable. A Strong's number is an index, not proof that a particular gloss is correct in context. Show the original word and its verse alignment when source data supports it.

## Data model (minimum)
- DatasetManifest: datasetId, version, canonId, language, edition, sourceName, sourceUrl, licenseId, attributionText, retrievedAt, checksum, reviewStatus.
- Book: bookId, canonOrder, testament, displayName, abbreviation, languageTintToken, chapterCount.
- Chapter: bookId, chapterNumber, verseCount.
- Verse: bookId, chapterNumber, verseNumber, text, language, editionId, sourceRecordId.
- TokenAlignment: verseRef, tokenIndex, surfaceForm, lemmaId, morphologyId, strongsId, alignmentConfidence, sourceRecordId.
- LexiconEntry: lemmaId, language, transliteration, glosses, definition, sourceRecordId.
- UserAnnotation: annotationId, userIdOrLocalProfileId, verseRef, kind, content, colorToken, createdAt, updatedAt.
- ReadingState: profileId, verseRef, updatedAt, history[].

All source-derived records retain provenance. Dataset updates must not silently overwrite user annotations.

## Content integrity and safety checks
- Validate all 66 book records and expected chapter/verse structure against a named reference manifest before calling the dataset complete.
- Detect missing verses, duplicate references, malformed Unicode, broken Hebrew/Greek combining marks, invalid Strong's identifiers, and orphaned token alignments.
- Right-to-left text must use correct bidi isolation; punctuation and verse numbers must not reverse or detach.
- Do not claim a full interlinear Bible until every included verse has passed source coverage and alignment checks. Report coverage separately for Hebrew, Greek, and English.
- Provide a visible correction/report pathway for suspected source or alignment errors.

## Accessibility and quality gates
- Keyboard and screen-reader navigation for books, chapters, verses, tabs, dialogs, and lexical panels.
- Adjustable font size, line spacing, margins, and high-contrast mode.
- Color is always paired with book name and icon/label.
- Reduced motion, no-animation mode, touch targets sized for mobile, and stable focus after page turns.
- Verify readability at phone, tablet, desktop, and both Pie Duo screen configurations.

## Acceptance test matrix
1. Canon: exactly 66 default books in canonical order; no duplicate IDs; every book opens.
2. Navigation: book/chapter/verse jump, previous/next, search, and return-to-position work.
3. Scripture: no placeholder text is presented as scripture; every verse resolves to a versioned source record.
4. Interlinear: Hebrew/Greek only appears where verified; alignment and RTL rendering survive resize, rotation, and screen-mode changes.
5. Study: lexical panels show provenance; unavailable fields do not fabricate values.
6. Persistence: bookmarks, notes, highlights, and reading position survive reload and cartridge eject/reinsert.
7. Visual: translucent scroll surfaces remain readable in light/dark backgrounds and on both displays.
8. Motion: page turns complete, do not trap input, and respect reduced-motion settings.
9. Offline: explicitly downloaded/installed datasets remain readable without a network; missing datasets show a clear offline state.
10. Privacy: local-only storage is accurately disclosed; no sync claim without a tested backend.
11. Performance: long chapters and rapid page turns do not freeze the reader or leak event listeners.
12. Regression: Pie OS cartridge switching, other cartridges, Cohen Series saves, and existing Bible bookmarks remain intact.

## Build sequence
- B0 — Audit current Bible data, reader modules, storage keys, source manifests, and existing QA before changing code.
- B1 — Make a source-backed 66-book catalogue and coverage report; do not fill missing scripture with placeholders.
- B2 — Build the readable 2D reader and persistence layer first.
- B3 — Add Hebrew/Greek alignment and lexical panels with coverage indicators.
- B4 — Add translucent book/page styling and motion only after contrast tests pass.
- B5 — Integrate the reader into Pie OS cartridge load/open/eject flows.
- B6 — Run automated tests plus manual phone/tablet/dual-screen acceptance and independent review.

## Current known limitations
This document defines the target contract. It does not certify that all 66 books, all verse data, complete interlinear alignment, audio, cloud sync, or the production cartridge are implemented. Verify the repository and source datasets before making those claims.

## Repository audit snapshot — 2026-12-28

The current default-branch source was inspected after this contract was added.

### Verified in source
- `assets/app.js` contains a Bible reader component with book/chapter/verse selectors, page navigation, single-page and facing-page layouts, keyboard arrows, touch swipe, KJV-only toggle, large-text toggle, and a 1611 availability notice.
- The reader declares a 31,102-page sequence ending at Revelation 22:21 and maps the 66 canonical book records into 12 lazy-loaded data volumes.
- The reader's in-app descriptive string reports 447,743 tappable original-language tokens, broken down as 447,125 verse words plus 618 heading/subscription tokens. This is a source-declared count, not an independently recomputed validation result.
- All 12 referenced files were confirmed to exist in the repository: `assets/bible/vol-1.json.gz` through `vol-12.json.gz`.
- The reader code includes KJV phrase search, reference lookup, Strong's-number search, original-word/gloss search, tappable word details, and on-device current-page/bookmark storage.
- The app's in-code product description calls the reader a complete translucent, colour-coded KJV interlinear Bible. Treat that as an intended/current product claim only; the page-material rendering and reading quality still require browser/device inspection and contrast testing.
- Bookmarks are capped at 50 and stored in localStorage; current page is also stored locally.
- The app source describes the STEP Bible original-word data as CC BY 4.0 and the KJV 1769 text as the standardised reading layer. `NOTICE.md` records attribution and says the 1611 layer remains empty pending a verified source.

### Not yet verified by this audit
- The compressed volume payloads were confirmed present, but were not all decompressed and schema-validated in this audit.
- No automated test run or browser/device acceptance run was performed as part of this repository inspection.
- The reader code inspected here does not establish notes/highlights, cloud sync, audio, cross-device backup, or complete WCAG conformance.
- A code-level statement that a feature exists is not proof that it works on every target browser, screen size, orientation, or offline state.

### Updated next steps
1. Add a repeatable data-validation script that decompresses all 12 volumes and checks book coverage, chapter/verse structure, duplicate references, source IDs, Unicode integrity, and token alignment.
2. Run the reader in the browser against every volume and verify navigation/search/bookmark persistence, including eject/reinsert through Pie OS.
3. Close gaps between current reader behavior and the target contract (especially notes/highlights, text-size controls, and explicit dataset coverage reporting).
4. Only then proceed to visual polish for translucent pages and animated turns, preserving reduced-motion and contrast behavior.


## Visual and collectible experience update — 2026-12-28

The visual brief is now a first-class product requirement, not optional decoration.

### The Living Glass Bible
- The Bible must feel like a premium, collectible translucent book while remaining unmistakably a Bible and immediately readable.
- The translucent treatment must exist on the reading pages themselves, not only on the cover, cartridge shell, or promotional artwork.
- Use layered optical depth: a lightly frosted page body, fine luminous page edges, restrained internal refraction, and a soft book-edge glow. Keep all effects behind or outside the text-safe area.
- Use warm metallic-gold details only for navigation, edition marks, and small hardware-like accents. Never use gold or glow as the primary scripture text color.
- Each of the 66 books has a stable translucent color identity. Book name, testament, chapter, and verse remain visible as text labels; color is never the only navigation cue.
- Page opening and turning should feel like a beautifully engineered dual-panel book: the two halves open, settle, and turn with believable depth. Provide instant-turn and reduced-motion alternatives.
- The physical-looking digital cartridge is a collectible object in its own right: translucent jewel material, a visible title/edition mark, distinctive edge treatment, a clear identity label, and a matching shelf presentation. Avoid visual clutter and avoid making it resemble a generic USB stick.
- The cartridge must communicate that it contains the complete Bible reading/study experience, not merely a shortcut that launches a remote website.

### Visual modes and finishes
- Crystal: clear/frosted glass with restrained gold details.
- Prismatic: controlled spectral edge refraction and fine holographic accents; scripture remains neutral and high contrast.
- Emerald: translucent emerald shell and subtle green page-edge identity.
- Royal: translucent amethyst shell with restrained gold details.
- These are design directions for future selectable editions, not claims that separate production cartridges currently exist.

### Readability rules
- Scripture text sits on a stable, high-contrast reading plane. Translucency is expressed through page material, edges, depth, and surrounding surfaces—not by lowering text opacity.
- Decorative highlights, reflections, page tint, and background motion must not reduce the contrast of scripture, references, or controls.
- Offer a plain high-contrast reading surface at all times.
- Verify text contrast and Hebrew/Greek diacritics at phone size, both Pie Duo panels, unified landscape, portrait, and tabletop layouts.
- Never animate scripture glyphs, distort text during a page turn, or place moving reflections across active lines.

### New visual acceptance gates
1. A reader can identify the current Bible book without relying on color alone.
2. All 66 book tints are distinguishable while keeping the scripture text neutral and readable.
3. Text remains legible over every supported page material, theme, and screen mode.
4. Page opening/turning works with touch, keyboard, reduced motion, and instant-turn settings.
5. The cartridge is recognizable as a Bible experience when docked and when displayed on the digital shelf.
6. The visual system does not imply that a concept render is a manufactured physical product.
7. A plain high-contrast mode remains available without loss of navigation or study features.

