# Design Brief: Black Mirror Barbershop

## Aesthetic Direction
Luxury barbershop — dark, sophisticated, masculine. Premium through restraint. Warm gold accents on high-priority elements. Editorial typography with serif confidence.

## Color Palette (Dark Mode)
| Token | OKLCH | Usage |
|-------|-------|-------|
| background | 0.12 0 0 | Deep black page background |
| card | 0.18 0 0 | Card/section containers |
| foreground | 0.94 0 0 | Primary text (near white) |
| accent | 0.74 0.13 44.5 | Gold — borders, highlights, CTAs |
| border | 0.28 0 0 | Subtle dividers |
| muted | 0.22 0 0 | Secondary backgrounds, disabled states |

## Typography
| Layer | Font | Usage |
|-------|------|-------|
| Display | Fraunces (serif) | Hero, section headings, premium typography |
| Body | DM Sans (geometric sans) | Content, labels, UI text |
| Mono | Geist Mono | Code/terminal (if needed) |

## Structural Zones
| Zone | Background | Treatment | Intent |
|------|------------|-----------|--------|
| Header | card (0.18) | Border-bottom accent divider | Fixed nav, minimal visual |
| Hero | background (0.12) | Full-width, centered imagery, gold accent | First impression — elegance |
| Content sections | background + card layers | Alternating, elevated cards | Clean zone separation |
| Services grid | card (0.18) | Gold-accented borders on cards | Premium tier emphasis |
| Gallery | background | Light overlay on images | Focus on photography |
| Booking form | card (0.18) | Multi-step with gold progress indicator | Trust through clarity |
| Footer | muted (0.22) | Border-top divider | Contact + hours info |

## Component Patterns
- **Buttons**: Primary (gold bg, dark text) for CTAs. Secondary (dark bg, gold border, gold text) for alternate actions.
- **Cards**: Dark container, gold left or top border (4px), minimal shadow. Used for services, barbers, booking steps.
- **Gallery**: Grid with subtle hover scale, light overlay on hover for service tags.
- **Form inputs**: Charcoal bg, light border, focus: gold ring. Minimal but precise.
- **Accent usage**: Gold sparingly — CTA buttons, active states, premium borders, progress indicators. Never background fill.

## Motion & Interaction
- Smooth transitions (0.3s cubic-bezier) on state changes.
- Hover: subtle scale (1.02) + shadow lift on cards.
- Gallery lightbox: fade in with scale.
- Form progress: animated step indicator with gold highlight.

## Constraints
- **No gradients** — solid colors only.
- **No neon or glow effects** — shadows are muted and grounded.
- **Spacing**: 4px/8px/12px/16px/24px/32px grid for rhythm.
- **Border radius**: 4px (sharp, minimal).
- **High contrast mandatory**: All text ≥4.5:1 contrast ratio against backgrounds.

## Signature Detail
Gold accent color (44.5° hue) appears only on premium interactive elements: primary buttons, active bookings, card borders for high-value services. This restraint signals luxury — less is more. Black Mirror → dark reflection aesthetic mirrored in typography (serif confidence) paired with clean geometry (sans-serif body).

## Responsive Notes
- Mobile-first: Hero image stacks, gallery becomes 2-column on mobile, 3-4 column on desktop.
- Booking form: full-width steps on mobile, side-by-side on desktop (if space allows).
- Header: hamburger menu on mobile, full nav on desktop.
