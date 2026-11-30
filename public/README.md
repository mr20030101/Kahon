# Kahon — logo assets

The mark is the Baybayin letter ᜃ (*ka*), the first syllable of *kahon* ("box"), drawn inside a box. The ᜃ is hand-constructed from arcs and lines (not a font letter), and its stroke matches the box's weight.

Every SVG has the wordmark converted to outlines (Plus Jakarta Sans ExtraBold), so nothing depends on a font being installed. Backgrounds are transparent except on icon tiles.

## svg/
| File | Use |
| --- | --- |
| `logo-horizontal.svg` | Default. App header, website, docs, email signature. |
| `logo-horizontal-inverse.svg` | The same lockup on dark backgrounds. |
| `logo-horizontal-mono.svg` | One colour, inherits `currentColor` from CSS. |
| `logo-stacked.svg` | Narrow or square spaces. |
| `mark.svg`, `mark-inverse.svg`, `mark-mono.svg` | Mark alone: colour, on dark, one colour. |
| `mark-small.svg` | Bolder cut for 44px and below. |
| `wordmark.svg`, `wordmark-inverse.svg` | The name alone. |

## icons/
PNG and SVG at every size a web app needs (16, 32, 180, 192, 512), a blue `icon-512-accent` version, and a multi-size `favicon.ico`. `favicon-snippet.html` has the `<link>` tags to paste into your `<head>`. The SVG favicon is the `favicon-32.svg` tile rather than the bare mark, so it stays visible on dark browser tabs.

## print/
Vector PDF and EPS: full colour, one ink (black or brand ink), and reverse.

## brand-tokens.css
The colours below as CSS variables.

## Colours
| Role | Hex | CMYK (approx.) | Use |
| --- | --- | --- | --- |
| `ink` | #16181D | 24 17 0 89 | Mark, headings |
| `sub` | #4B5160 | 22 16 0 62 | Secondary text |
| `accent` | #3B5BDB | 73 58 0 14 | Fills, app icon, buttons |
| `accent_text` | #2F49B8 | 74 60 0 28 | Links and text in blue |
| `light` | #F5F6FA | 2 2 0 2 | Page background, mark on dark |
| `mist` | #D5D9E3 | 6 4 0 11 | Borders, rules |

The CMYK values are straight arithmetic conversions, not press-matched. Check them against a printed swatch before a big print run.

## Rules
- Clear space on all sides = half the mark's height.
- Minimum sizes: mark 24px, horizontal lockup 112px wide. Below 44px use `mark-small.svg`.
- Bright blue `#3B5BDB` is for fills. For blue text on white, use `#2F49B8`.
- Don't stretch, recolour, tilt, outline or add shadows to the logo, and don't place it on a busy or low-contrast background.
- Don't swap the ᜃ for a font version or another Baybayin letter.

## Heads-up
- The inverse and reverse files are white, so they look blank on a white screen. That's expected.
- The `-mono` files use `currentColor`. They show black until a parent element sets a `color`.
