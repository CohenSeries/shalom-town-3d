# Pie Duo — Billion Times Better Study (v2.41)

Cohen direction (2026-12-15): "Learn how to make this completely
better a billion times better." Honest reading: not a literal
billion-fold claim — study the best handheld / OS / 3D / spatial
design, take every lesson that fits Pie Duo canon, apply, prove
with QA, keep phone feel as the final judge. Original Cohen Series
design only; named products are study references, never copied
branding, UI assets, or trade dress.

## What the best do (study)

### Handhelds (Steam Deck OLED / Switch class)
- Instant suspend/resume is the feature: pick up, you're back in
  under seconds, progress never lost. Interrupted play is normal.
- Legibility at arm's length: smallest text ≈2.5% of screen height.
- Frame rate is a battery decision: a locked 40fps beats unstable
  50–60; ship a named preset, scale resolution/shadows first.
- Ergonomics = refined touch points, balance, big targets, not
  benchmark chasing. Console-like shell, zero driver babysitting.
Sources: https://gamedesignerx.com/blog/seven-inches-and-a-thumbstick-designing-your-game-for-handheld-pcs
https://letallplay.org/blog/steam-deck-oled-review-the-handheld-pc-that-fixes-what-mattered/

### Spatial OS (visionOS class)
- Three containers — windows, volumes, immersive spaces; reach for
  the smallest that does the job. Reading/forms = window; a 3D
  model/board = volume; full takeover only when earned.
- Glass materials pick up surroundings; vibrancy keeps text legible;
  depth shallow inside a window, soft contact shadow, z-offset
  sparingly. No pure black/white slabs.
- Hover/highlight state is mandatory, targets generous (60pt class),
  primary content centered near/below eye level, anchored not chasing.
Sources: https://saglitz.com/design/visionos-spatial-design
https://www.agskills.dev/ehmo/platform-design-skills/visionos-design-guidelines

### Foldable / dual-screen (Android guidance)
- Posture drives layout: closed = glance, book = left/right split,
  tabletop/tent = content top, controls bottom, flat = multi-pane.
- The hinge is full occlusion: never put controls, dialogs or text
  across the fold.
- Continuity: unfolding must never feel like a reload — state,
  scroll and focus survive every posture change.
Sources: https://developer.android.com/develop/ui/compose/layouts/adaptive/foldables/learn-about-foldables
https://www.uiuxatlas.com/lessons/responsive/foldable-and-dual-screen-design/

### 3D on phones (Three.js)
- Cap DPR (1.25–2 by tier; uncapped 3× renders 9× the pixels),
  reuse geometry/materials, instancing, draw-call budgets,
  on-demand/paused rendering when hidden or settled, dispose GPU
  resources, physical transmission only on hero surfaces.
Sources: https://r3f.docs.pmnd.rs/advanced/scaling-performance
https://invokfung.github.io/blog/2025/08/26/threejs_08_low_end_performance/

## Applied in v2.41
1. **Continue / instant resume** — Pie OS remembers recent Pies
   (local only); Home leads with one big "Continue" card. Fold,
   reopen, switch — place kept, no reload feeling.
2. **Find it fast** — plain-words search over experiences
   ("bible", "learn", "movie") + keyboard 1–8 / H / Esc, big
   60px-class targets, hover/focus lift kept shallow.
3. **Spatial containers named** — every Pie labelled Window /
   Volume / Immersive (smallest container that does the job),
   Universe alone is Immersive; identity is a Window widget.
4. **Posture intent** — hinge angle maps to glance / book /
   tabletop / flat intent with hinge-safe rule stated in-product.
5. **Adaptive quality tiers** — device signals pick DPR cap +
   frame target (30/40/60) for the 3D model; render pacing,
   pause when hidden, dispose kept. Battery is a design input.
6. **Hover feedback on the 3D model** — mouse hover shows what is
   operable before you tap (spatial hover rule).

## Canon held
Pie Duo parent platform; Universe one Pie inside, no privilege.
Translucent color-coded shell, 8 Cohen colors. Cross/logo only,
never Star of David, never one-eye button. Bible opened/studied,
never a weapon. Letters allies. Motto "Be a light. Be saved."
No invented specs/prices/reviews; concept model labelled.

## Still honest / next
Cohen real-phone feel unverified (resume speed, search, hover,
fps/heat). Enforced plugin sandbox, account/cloud sync, headset
WebXR, physical hardware: planned, not claimed. Next proof is
Cohen's phone, then Animation Lab + Alef Learning Moment slices.
