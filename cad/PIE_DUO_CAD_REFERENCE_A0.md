# PIE DUO — CAD / 3D Asset Reference Pack
**Revision:** A0 · **Status:** visualization specification · **Units:** mm reference scale

## Design intent
A premium, translucent, futuristic *digital 3D platform prop* for the Pie OS / Gold Alone experience. This pack defines a consistent modelling scale and visual material system for the interactive 3D scene. It is **not a physical-device manufacturing release**.

## Hard architecture rules
- Exactly **two** display leaves: left and right.
- Each display can show independent content (dual mode) or act as one continuous panoramic canvas (unified mode).
- User-selectable portrait/landscape rotation; rotation is a scene transform, not a third panel.
- No lower screen, bottom screen, or third display.
- Hinge is central; screen content is inset into the two display faces.
- Controller and cartridges are separate accessories, not extra displays.
- Cartridge visuals are collectible translucent pieces in protective crystal-like vaults. Multiple independently selectable/ejectable experiences are represented in the UI; the pictured three pieces are illustrative, not a physical slot count.

## Nominal visual envelope
| Element | Reference dimensions (mm) | Notes |
|---|---:|---|
| Open Pie Duo envelope | 284 W × 190 H × 9 T | Leaves laid flat, excluding hinge projection |
| Left display leaf | 132 W × 190 H × 9 T | One display only |
| Right display leaf | 132 W × 190 H × 9 T | One display only |
| Centre hinge zone | 20 W × 182 H | Visual hinge barrel |
| Active display aperture, each | 120 W × 160 H | 6 mm nominal bezel around active area |
| Controller | 145 W × 58 H × 18 T | Separate wireless-style game controller prop |
| Cartridge body | 32 W × 44 H × 7 T | Collectible visual cartridge |
| Crystal vault | 40 W × 54 H × 12 T | Protective display case |

*These are modelling proportions, not confirmed product dimensions, ergonomic validation, or manufacturing tolerances.*

## Visual material / shader schedule
| ID | Appearance | Suggested digital shader | Use |
|---|---|---|---|
| M01 | Crystal-clear cyan glass | Transmission 0.88, roughness 0.08, IOR 1.46, subtle cyan tint | Outer shell / vault |
| M02 | Frosted translucent pearl | Transmission 0.55, roughness 0.28 | Inner structural panels |
| M03 | Warm champagne gold | Metallic 0.82, roughness 0.24 | Hinge, trim, fine accents |
| M04 | Deep midnight ceramic | Metallic 0.18, roughness 0.32 | Rear chassis / controller |
| M05 | Optical display glass | Roughness 0.06, emissive content layer | Two screen faces |
| M06 | Jewel cartridge resin | Transmission 0.72, roughness 0.12, per-cartridge tint | Cartridge body |
| M07 | Soft-touch graphite | Roughness 0.62 | Controller grip surfaces |

These are rendering parameters only. They do not specify actual glass, polymer, coatings, plating, or supplier-grade materials.

## CAD scene layers
1. `00_DATUM` — origin at hinge centre; X across displays, Y vertical, Z thickness.
2. `01_LEFT_LEAF` — left chassis and one active screen.
3. `02_RIGHT_LEAF` — right chassis and one active screen.
4. `03_HINGE` — central hinge barrel and decorative knuckles.
5. `04_CONTROLLER` — separate controller prop.
6. `05_CARTRIDGE` — cartridge bodies, one object per collectible.
7. `06_VAULT` — clear protective cases.
8. `07_GRAPHICS` — dimension callouts, labels, material swatches.

## Views required for the next model pass
- Front orthographic, open / dual display.
- Front orthographic, unified display state (same two panels, one continuous image).
- Rear orthographic, shell and hinge.
- Side profile, closed and open poses.
- 3/4 hero view with controller and collectible cartridges.
- Exploded view with left leaf, right leaf, hinge, controller, cartridges and vaults separated.
- Screen-count QA overlay proving exactly two display planes.

## Validation gates before calling this a CAD release
- Confirm all geometry is dimensionally consistent with the nominal envelope.
- Check hinge articulation and prevent leaf collision through the chosen pose range.
- Confirm two and only two display planes in every mode.
- Check normals, watertightness where applicable, mesh intersections, UVs, and material transparency sorting.
- Test the model in the target Three.js renderer on desktop and mobile.
- Obtain human design review before treating proportions, materials, or ergonomics as approved.

## Included source
- `pie-duo-reference-model.scad` — parametric reference geometry, open pose.
- `pie-duo-dimension-sheet.svg` — dimensioned front/side/accessory sheet.

**Not included / not claimed:** production CAD, tolerances, structural analysis, hinge fatigue, flex cable, thermal design, electronics packaging, water/dust sealing, regulatory compliance, or manufacturing-ready exports.
