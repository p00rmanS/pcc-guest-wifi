# Assets

## Current Status

| File | Used for | Status |
|---|---|---|
| `pcc2.jpg` | Header logo (`.hero__logo`) | ✅ In use |
| `kap.png` | "Continue Your PCC Journey" promo image (`.promo__image`) | ✅ In use |
| `pcc-guest-background.jpg` | Hero background photo | ⚠️ Still a placeholder — not supplied yet |
| `pcc1.png` | Not currently referenced | Spare/unused logo variant kept in this folder |
| `Flower_edited.png` | Not currently referenced | Spare asset kept in this folder |

The hero background (`pcc-guest-background.jpg`) still needs a real,
PCC-approved scenic photo — see requirements below. Until it is
supplied, the hero displays as a solid deep-green panel (the CSS
background-color fallback), which still looks intentional but is not
the final design.

## Required Asset Still Needed

### `pcc-guest-background.jpg`
- Wide, scenic PCC photo (e.g. gardens, villages, lagoon) used as the
  full-width hero background
- Recommended size: **1600×1000px minimum** (16:10-ish works well;
  the hero crops/covers responsively at any width)
- Format: JPG, optimized/compressed for web (target roughly 150–300KB)
- Choose an image with enough tonal contrast/darkness in the lower
  portion, since a dark overlay is applied for text readability — very
  busy or already-bright images may still reduce legibility

## Assets Currently In Use

### `pcc2.jpg` (320×320) — header logo
- Displayed at ~72–88px in a circular frame with a white background pad
- Already square with a white background, so it renders cleanly in the
  circular logo treatment as-is

### `kap.png` (1200×922) — promo card image
- Displayed at a 4:3 crop (`object-fit: cover`, `object-position: center 30%`)
  to keep the subjects' faces in frame
- If a different promo photo is supplied later, keep it close to a 4:3
  aspect ratio to avoid awkward cropping, or adjust `object-position`
  in `styles.css` (`.promo__image`) to re-center the crop

## Optimization Guidance

- Compress all images before adding them (e.g. via an image optimizer
  or `squoosh.app`-style tooling) — no build pipeline processes these
  automatically
- Avoid extremely large source files (multi-MB camera originals);
  resize to the dimensions above first
- Do not rely on external image CDNs or hosted URLs — all assets must
  live locally in this `assets/` folder per the project's
  no-external-resources requirement
