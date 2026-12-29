---
version: alpha
name: ehgp.github.io
description: EHGP portfolio. Plum accent, rounded cards with an offset plum shadow, light and dark.
---

# Design

Next.js static export with MUI 7. Values live in `src/theme/mui-theme.ts`
(palettes) and `src/app/globals.css` (page, shadow, social link colours).

## Type, shape, components

- Body: Inter. h1 to h3 and navigation: Roboto Mono, uppercase.
- Cards (MUI Paper): radius 16px, 1px divider border, 24px padding, shadow
  offset up and left in translucent plum.
- Buttons: pill, uppercase, no elevation.

## Dark mode

Follows the device on a first visit; the toggle in the navigation card saves a
one-year `theme` cookie. `public/theme-init.js` sets `data-theme` on `<html>`.

| Role | Light | Dark |
|------|-------|------|
| Page | `#FAF7FA` | `#000000` |
| Card | `#FFFFFF` | `#0A0A0A` |
| Text | `#17131A` | `#F5F5F5` |
| Quiet text | `#55505A` | `#BDBDBD` |
| Border | `#D9D0DC` | `#333333` |
| Accent, links, focus | `#8A3D8A` | `#D390D3` |
| Text on accent | `#FFFFFF` | `#FFFFFF` |
| Second accent | `#08617B` | `#8CE6FF` |
| Card shadow | plum 14% | plum 35% |
| GitHub, Medium | `#17131A` | `#FFFFFF` |
| Twitter | `#0B6AA8` | `#1DA1F2` |
| LinkedIn | `#0A66C2` | `#3B8FE0` |
| Medium (gold) | `#8A5200` | `#FFA930` |

Error, warning and success are MUI's defaults for each mode. Stats cards,
badges and Drive embeds are pictures or third-party frames and keep their own
colours.
