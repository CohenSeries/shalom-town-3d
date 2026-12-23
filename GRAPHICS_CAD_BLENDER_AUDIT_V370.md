# v3.7 Graphics / CAD / Blender Audit (Fable-type quality bar)

Executed inventory 2026-12-22: 25 GLBs in src/assets/models, 5,935,336 bytes total.
0/25 have animations; 0/25 have skins/rigs. Largest: shalom-ark-runner 577,672 B;
comic-jerusalem-backdrop 421,992 B; cohen-study-desk 370,388 B; cohen-character
321,936 B (104 meshes, 9 materials, static). Pie Duo Rev D reference CAD:
2 STEP files (10,533,065 B), 120 STL files (43,990,621 B) — reference geometry
only, not a physical product, no manufacturing/safety claim.

Verdict: playable, not premium. Ceiling is art/animation, not renderer:
static unrigged characters, many small meshes/materials per GLB, procedural
town forms. Next quality steps in order: (1) rig hero + 8 clips, foot IK;
(2) merge/cache GLB materials, LODs; (3) palette discipline + one key light;
(4) sky/water sun sync, facade emissive night-only; (5) bloom/GTAO only with
phone headroom proof. Web Three.js — not console photoreal, no invented reviews.
