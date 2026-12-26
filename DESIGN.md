# Valta Enterprises — Design System

Single source of truth for the Valta Enterprises & Building Solutions interface.

## 1. Brand Palette

Sampled directly from `public/assets/logo.jpg`. Pure vanilla CSS custom properties (`:root`).

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--valta-orange` | `#FF8E02` | Logo spotlight ring, top horizon accent, and subtle geometric backdrop plane. |
| `--valta-orange-deep` | `#B86200` | Accessible amber icon/text accent on light surfaces. |
| `--valta-blue` | `#08498B` | Primary CTA button, brand title, focus rings, checkbox fill, links, and geometric backdrop plane. |
| `--valta-blue-hover` | `#06396D` | Primary button hover state. |
| `--valta-blue-active` | `#04284D` | Primary button active/press state. |
| `--valta-ink` | `#0F172A` | Headings and input text. |
| `--valta-muted` | `#526072` | Subtitles and helper copy. |
| `--valta-subtle` | `#64748B` | Captions and footer text. |
| `--valta-bg` | `#EEF2F7` | Cool light architectural canvas with layered CSS geometric planes. |
| `--valta-surface` | `#FFFFFF` | Card surface. |

## 2. Typography

- **Typeface:** `Plus Jakarta Sans` (weights 400, 500, 600, 700).

## 3. Layout & Hero Logo

- **Layered geometric backdrop:** Pure CSS radial washes + angled steel-blue and orange architectural planes (`clip-path`) + `4px` top horizon bar (zero photos, zero grids, zero purple).
- **Highlighted logo lockup:** Large `96px × 96px` (`72px` mobile) logo placed outside the card at the top-left inside an orange-to-blue gradient frame with white inner border and halo, paired with bold labels (`Valta Enterprises` `1.75rem`, `Building Solutions & Project Management`, and `Operations & Staff Portal` pill), plus a subtle `VT` vector silhouette in the bottom-left background.
