# GSS Design System

Brand system built for **GSS Security and Facility Management Services** (Bengaluru, Karnataka).

## 1. Brand Color Tokens
Sampled directly from the official high-resolution GSS logo (`assets/images/logo.png`).

| Token | Hex | Role |
|---|---|---|
| `--color-navy-950` | `#021636` | Deep authority surface (hero scrim, footer, QRT dark band) |
| `--color-navy-900` | `#032251` | Primary brand navy (official logo text & authority elements) |
| `--color-navy-800` | `#0B2E59` | Secondary deep navy hover & elevated accents |
| `--color-brand-blue` | `#1867A8` | Official corporate blue (links, eyebrows, active states) |
| `--color-brand-blue-soft` | `#EBF3FA` | Light informational tint for cards & subtle bands |
| `--color-gold-500` | `#F0B32A` | Official logo gold (primary CTA, restrained rules, highlights) |
| `--color-gold-400` | `#F5C758` | Hover & dark-surface display highlight |
| `--color-gold-600` | `#C98E0E` | High-contrast gold accent on light backgrounds |
| `--color-surface-bg` | `#F6F8FB` | Clean architectural light canvas |
| `--color-surface-card` | `#FFFFFF` | Card surface |
| `--color-ink-700` | `#243447` | Primary body copy |
| `--color-ink-500` | `#4F6177` | Secondary supporting copy |
| `--color-line-200` | `#DFE6EF` | Hairline structural borders |

## 2. Logo Preservation Rules
- Official source: `assets/images/logo.png` (3130×1216 RGBA, untouched).
- Web assets in `public/assets/brand/`:
  - `gss-logo-transparent.webp` / `.png` (flood-filled outer white removed while preserving all interior whites)
  - `gss-logo.webp` (clean trimmed white-background version for social/structured data)
  - `favicon.png` & `apple-touch-icon.png` (square-padded undistorted official logo)
- On dark hero/footer surfaces, the original full-color logo sits cleanly inside a crisp white architectural badge to maintain 100% authentic logo colors and contrast.
- Never cropped, stretched, distorted, recolored, or recreated.

## 3. Typography
- **Display & Headings**: `Space Grotesk` (weights 500, 600, 700), tight tracking `-0.025em`.
- **Body & Navigation**: `Manrope` (weights 400, 500, 600, 700, 800).
- **Scale**:
  - Hero H1: `text-4xl sm:text-6xl lg:text-[4.65rem]`, line-height `1.02`
  - Section H2: `text-3xl sm:text-5xl`, line-height `1.08`
  - Card H3: `text-lg sm:text-2xl`
  - Body: `14px–16px`, line-height `1.65`

## 4. Layout & Rhythm
- Max container width: `1320px` (`.site-container`) with equal horizontal edges (`20px` mobile, `32px` tablet, `40px` desktop).
- Deliberate visual rhythm alternating crisp white, light architectural `#F6F8FB`, blueprint grid, and deep navy authority bands (`#032251` / `#021636`).
- Zero horizontal overflow (`overflow-x: clip` on `html` & `body`).
- Minimum interactive touch target height: `44px–52px` on mobile and desktop.

## 5. Motion & Easing
- Single animation engine: `framer-motion` wrapped in `<MotionConfig reducedMotion="user">`.
- Shared easing curve: `[0.22, 1, 0.36, 1]` (crisp architectural settle, zero bouncy overshoot).
- Scroll animations use `viewport={{ once: true, amount: 'some' }}` so elements never stay trapped invisible on short viewports.
- Subtle hero security-scan accent rule and QRT escalation pulse line pause automatically under `prefers-reduced-motion`.
