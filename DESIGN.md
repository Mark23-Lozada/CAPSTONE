# Valta Enterprises — Design System

Single source of truth for Valta Enterprises & Building Solutions interface colors is `resources/css/brand-tokens.css`. The login and portal stylesheets import it.

## 1. Brand Palette

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--valta-orange` | `#FF8500` | Login diagonal field and dashboard card top accent. |
| `--valta-orange-deep` | `#F05A00` | Orange text and icons on light surfaces. |
| `--valta-orange-light` | `#FFB347` | Light variation in the login background. |
| `--valta-orange-hover` | `#F05A00` | Login primary button hover. |
| `--valta-orange-active` | `#D84F00` | Login primary button pressed state. |
| `--valta-blue` | `#08498B` | Admin primary actions, active navigation, and focus rings. |
| `--valta-blue-hover` | `#06396D` | Admin primary action hover. |
| `--valta-blue-active` | `#04284D` | Admin primary action pressed state. |
| `--valta-ink` | `#202124` | Headings and primary text. |
| `--valta-muted` | `#526072` | Supporting copy and table content. |
| `--valta-subtle` | `#64748B` | Captions and secondary labels. |
| `--valta-bg` | `#FFFFFF` | Page background. |
| `--valta-surface` | `#FFFFFF` | Cards, sidebar, and top bar. |
| `--valta-border` | `#DCE4EE` | Card, table, and navigation separators. |
| `--valta-input-border` | `#D3DCE7` | Form input borders. |

## 2. Typography

- **Login:** locally hosted Manrope, preserving the current login appearance.
- **Admin and portal pages:** locally hosted Plus Jakarta Sans.
- Both variable fonts are self-hosted from `resources/fonts` and bundled by Vite.

## 3. Login Page

- White page with a filled orange diagonal upper field, soft orange-white transition, and restrained particles.
- Circular VT logo and company name sit together in the upper-left branding area.
- A centered white login card keeps the monochrome VT mark overlapping its top edge.
- Responsive layout and existing authentication form behavior are maintained in the login Blade/CSS files.

## 4. Admin Dashboard

- `resources/views/layouts/admin.blade.php` provides the desktop sidebar, page-title top bar, signed-in admin name, and CSRF-protected sign-out form.
- The sidebar uses the local VT logo, Valta Enterprises name, and the real admin dashboard route with an accessible active state. On narrow screens the navigation is available from a keyboard-operable disclosure menu.
- The content area uses the shared white surface, subtle borders, and a 4px orange top accent. Primary actions and focus indicators use the existing blue tokens; orange is reserved for accents and orange text/icons use `--valta-orange-deep`.
- Dashboard totals and recent-user rows come from the `users` table. Empty user lists render an explicit empty state.
- Reusable Blade components in `resources/views/components/admin` provide stat cards, content cards, data tables and empty state, primary and secondary buttons, form inputs, status badges, and sidebar navigation.
- The admin view uses local Plus Jakarta Sans and the shared palette; it does not load a dashboard UI library or add decorative geometric backgrounds.
