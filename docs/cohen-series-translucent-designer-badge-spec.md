# Cohen Series Translucent Designer Badge
## Design intent, 3D-print specification, and productization brief

**Status:** design-development specification; not a production-ready CAD release.  
**Product family:** Cohen Series 22 achievement badges, plus separate Alef Gate and Tav Final Gate editions.  
**Brand line:** Cohen Laban Enterprises.  
**Motto:** “Be a light. Be saved.”

## 1. Product definition

A premium, collectible, wearable 63 × 88 mm badge with a translucent glass-like body, crisp Paleo Hebrew and modern Hebrew artwork, a refined gold-toned identity detail, and an optional sealed holy-water capsule. It should feel like a small piece of futuristic educational jewelry or a museum-quality achievement token—not a thick toy, opaque plaque, or generic keychain.

The 22 standard badge designs share one mechanical platform. Only the letter artwork, capsule identity, translucent accent tint, and companion-specific graphic elements change. Keep Alef Gate (C0) and Tav Final Gate as distinct special editions rather than silently folding them into the 22-card run.

## 2. Design language

- Main body: optically clear or softly frosted translucent material; no opaque color fills.
- Accent palette: translucent crystal, dawn desert gold, earth brown, stone gray, river teal, sky blue, ember red, and crown amethyst violet. Use tint in the material or a translucent insert—not a heavy opaque coating.
- Primary mark: Cohen Series Torah/book/cross/lamp direction, used only where the canon permits. Do not place the main logo on Letter Card fronts.
- Letter face: Paleo Hebrew and modern Hebrew both present; glyphs must be legible at arm's length and at small screen/print sizes.
- Text: high contrast Frost White or a validated metallic-look inlay/print. Do not depend on gold-on-clear alone for accessibility.
- Finish: polished optical face with restrained edge diffusion; no gradients baked into the artwork.
- Hardware: lanyard-ready, low-profile, smooth edges, no sharp points.

## 3. Shared geometry — target envelope

| Feature | Target | Status / action |
|---|---:|---|
| Outer card | 63 × 88 mm | Existing canon target |
| Corner radius | R3 mm | Existing canon target |
| Main body thickness | 2.2 mm | Existing material target; confirm process |
| Overall tolerance | ±0.05 mm | Aspirational; validate achievable process and measurement |
| Maximum warp | 0.4 mm | Prototype acceptance target; inspect on flat plate |
| Lanyard hole location | 9 mm from top edge, top-center/top-right direction | Exact hole diameter and edge clearance still need dimensioned drawing |
| Holy-water reservoir | Ø10.1 mm × 1.0 mm deep | Replace with a liquid-compatible reservoir; final volume and geometry require calculation and testing |
| Clear dome | approx. Ø10 mm × 2.5 mm dome height | Existing concept; mating lip and retaining method unresolved |
| Seal | Silicone micro O-ring | Cross-section, hardness, squeeze, groove, and supplier grade unresolved |
| Holy-water fill | 0.3 cc | Target volume not yet fixed; determine from reservoir geometry, headspace, fill process, and thermal expansion |

**Do not release manufacturing CAD until the holy-water reservoir, dome, and O-ring are dimensioned as one sealed assembly.** The current 10.1 mm × 1.0 mm recess holds only about 0.080 cc before tolerances, so it cannot hold 0.3 cc. Redesign the liquid chamber and dome as one sealed assembly; set a smaller verified fill volume or increase the chamber envelope. Include headspace for thermal expansion and a controlled filling/closing process.

## 4. Material and process recommendation

### Preferred prototype route: clear SLA / MSLA resin
Use a manufacturer-rated transparent resin for the first detailed visual and fit prototype. Print a flat coupon first. Follow the resin manufacturer's wash and post-cure instructions exactly. Evaluate clarity after sanding and polishing; test any clear coat on a coupon before applying it to a badge. Clear resin may still show haze, yellowing, brittleness, support marks, or post-cure distortion. Treat this as a visual/fit prototype, not automatically as an optical-grade finished product.

### Alternate prototype route: translucent FDM
Use natural/clear PETG for fit, durability, and lower-cost iterations. FDM layer lines and internal scattering usually make the result less glass-clear. Use it for early prototypes, not as the default premium optical finish.

### Production route to evaluate after prototype
For repeatable high-clarity parts, obtain quotes for optical clear cast/acrylic components, machined or molded clear polycarbonate, or a specialist resin-casting process. Compare clarity, scratch resistance, UV stability, impact resistance, production volume, and per-unit cost. Do not assume a 3D printer is the best final process for every volume.

### Safety and wearability
- Do not use brittle resin for a badge intended to be worn or handled roughly without impact testing.
- Do not use uncured resin or an unverified coating in skin-contact areas.
- Round and polish edges; inspect hole strength and lanyard pull-out.
- Keep holy water hermetically contained and inaccessible during ordinary wear; use a mechanically retained, liquid-compatible dome and validated seal. Do not market the badge as a drinking vessel or imply the contents are sterile. Confirm fluid compatibility, leakage resistance, evaporation control, and safe handling.
- Test temperature, drop, scratch, UV/color stability, and repeated lanyard loading before sale.
- Provide material and care information with the finished product.

## 5. Digital design deliverables

Each badge design should ship as a controlled package:
1. Native editable CAD source (parametric STEP or native CAD project).
2. 3MF print file with named parts, units in millimeters, and intended orientation.
3. STL mesh export for broad printer compatibility.
4. 2D dimensioned drawing PDF: front, back, side, section through holy-water reservoir, lanyard detail, and assembly detail.
5. Exploded assembly view and bill of materials.
6. Artwork source: vector SVG/PDF for Hebrew letterforms and permitted brand elements.
7. Revision notes, material assumptions, print settings tested, and inspection checklist.
8. Personal-use license for digital designer downloads; commercial reproduction requires a separate license.

All exports must be checked for watertight meshes, non-manifold edges, correct units, wall thickness, clearances, and fit with the actual printer/material profile.

## 6. Product tiers for the Storehouse

These are proposed positioning tiers, not final prices:

| Edition | What the customer receives | Planning price |
|---|---|---:|
| Digital Designer File | STL/3MF plus personal-use license and preview render | $24 |
| Translucent Made-to-Order | Finished printed badge, polished/finished and inspected | $59 |
| Premium Collector Edition | Finished translucent badge, sealed holy-water feature, refined metallic-look detail, presentation case, numbered certificate | $99 |

Before publishing prices, calculate material, machine time, labor, failed-print allowance, finishing, assembly, packaging, payment fees, taxes, shipping, returns, and margin. A downloadable file must not imply that a customer may resell prints or redistribute the file. State printer/material compatibility and the exact license.

## 7. Prototype gates and acceptance checklist

**Gate A — visual prototype**
- Confirm front/back composition and both Hebrew scripts.
- Confirm the transparent color tint and legibility in daylight and warm indoor lighting.
- Print 1:1 sample and compare with 63 × 88 mm drawing.

**Gate B — mechanical prototype**
- Verify lanyard-hole diameter, edge clearance, pull strength, and wear comfort.
- Reconcile reservoir volume, dome, O-ring groove, retention, and assembly.
- Measure flatness/warp and all critical dimensions.

**Gate C — finish and durability**
- Compare clear SLA, translucent PETG, and supplier-made optical sample.
- Test scratch, drop, UV/color stability, cleaning, and repeated handling.
- Check for sharp edges, cracks, exposed resin, leakage, and loose inserts.

**Gate D — sale readiness**
- Freeze revision and publish exact materials, dimensions, care, lead time, and license.
- Obtain actual supplier/manufacturing and fulfillment quotes.
- Photograph the approved production sample; do not use a render as proof of a finished product.
- Only then confirm retail price and enable made-to-order checkout.

## 8. Decisions still required before production CAD

1. Exact lanyard-hole diameter and whether the hole is centered or offset.
2. Whether the holy-water feature is mandatory on every badge or reserved for premium editions.
3. Final holy-water fill volume and headspace after the reservoir is redesigned.
4. Whether the badge is a rigid wearable card or a display collectible with a separate lanyard adapter.
5. Preferred final manufacturing route after supplier sample comparison.
6. Final Hebrew glyph artwork, companion illustration, and color mapping for all 22 badges.

## 9. Non-negotiable quality rule

Do not call a design “perfect,” “production-ready,” “waterproof,” “impact-safe,” or “validated” until the corresponding CAD inspection, physical prototype, and test evidence exist. The target is a coherent, beautiful design that can actually be manufactured consistently—not merely a convincing render.
