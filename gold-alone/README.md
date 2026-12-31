# GOLD ALONE — Cinematic Campaign

Gold Alone is an original Pie Duo game cartridge: a warm, funny, cinematic third-person winter adventure about a young inventor protecting Meridian City’s Winterlight Core.

## Canonical runtime

The current playable prototype remains at the repository root:
- `gold-alone-campaign.html` — Three.js campaign prototype.
- `gold-alone.html` — compatibility redirect.
- `pie-duo-audio-dialogue.js` — shared Pie Duo dialogue/audio engine.

This folder holds the dedicated campaign production bible, cinematic standards, and reusable timeline foundation. It does not replace the canonical Pie Duo shell or create a third display.

## Product boundaries

- Pie Duo is the parent digital platform.
- Pie OS hosts the Gold Alone cartridge.
- The game supports Pie Duo dual-display and unified-wide modes across exactly two displays.
- The second display is tactical information in dual mode, never a third screen.
- Cartridge ejection must not erase campaign progress.
- The game follows Shalom Town’s shared visual language while retaining its own original winter-adventure identity.

## Production truth

The current browser campaign has three playable missions. The full campaign plan in `CAMPAIGN_LEVEL_BIBLE.md` defines the intended 11-night story and Dawn Finale. Additional chapters, final character rigs, authored cinematics, voice performances, and device acceptance are production work—not features to claim complete before they exist.

## Files

- `CAMPAIGN_LEVEL_BIBLE.md` — full 11-night campaign plus Dawn Finale.
- `CINEMATIC_PRODUCTION_STANDARD.md` — shot, camera, animation, audio, accessibility, and acceptance rules.
- `cinematic-timeline.mjs` — deterministic, engine-independent timeline utilities.
- `cinematic-timeline.test.mjs` — automated timeline contract tests.
