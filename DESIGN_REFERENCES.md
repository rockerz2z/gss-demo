# Design References → Implementation Map

**Project:** GSS Security & Facility Management Services — **The Protection Grid**

Every reference website from the brief was reviewed and selectively adapted (never copied verbatim or bloated into generic templates).

| # | Reference | Pattern / Concept Studied | GSS Section Used | Implementation File | Status |
|---|---|---|---|---|---|
| 1 | `60fps.design` | Easing physics, button press feedback, header sticky transitions | Navigation, Tabs, CTAs | `src/components/layout/Header.tsx`, `Buttons.tsx` | Implemented |
| 2 | `prompt-motion.com` | Kinetic marquee, gold scan accent, masked image reveals | Brand Intro, About marquee, Hero scan | `BrandedIntro.tsx`, `AboutEditorial.tsx`, `HeroGuardian.tsx` | Implemented |
| 3 | `motionsites.ai` | Cinematic dark-to-light transitions, scroll storytelling, layered 3D hero | Full homepage rhythm, Hero, Working Process | `HeroGuardian.tsx`, `EditorialLowerSections.tsx` | Implemented |
| 4 | `posts.design` | Oversized editorial display typography & asymmetrical image balance | About GSS, Why GSS, Compliance ledger | `AboutEditorial.tsx`, `EditorialLowerSections.tsx` | Implemented |
| 5 | `pixlpin.com/designs/site` | Varied section compositions preventing template repetition | All 16 unique section architectures | `src/components/protection-grid/*` | Implemented |
| 6 | `bentogrids.com` | Asymmetrical multi-span Bento cards | Core Services (`02`), Why GSS (`10`) | `CoreServicesBento.tsx`, `EditorialLowerSections.tsx` | Implemented |
| 7 | `designdetails.io` | Fine spacing, hairline dividers, document-grade visual polish | Compliance Ledger, Header mega-menu | `EditorialLowerSections.tsx`, `Header.tsx` | Implemented |
| 8 | `reactbits.dev` | `SplitText`, `SpotlightCard`, `Magnet`, subtle particle ambiance | Hero typography, Bento/Why cards, CTAs | `MotionPrimitives.tsx`, `HeroProtectionGridScene.tsx` | Adapted (original TS/Framer source) |
| 9 | `21st.dev` | Animated mega-menu, Shimmer CTA, interactive tabs, timeline, footer | Header, CTAs, Security tabs, QRT timeline | `Header.tsx`, `SecurityShowcase.tsx`, `QRTSignalTimeline.tsx` | Adapted |
| 10 | `uiverse.io` | Glossy diagonal button shimmer (`btn-shimmer`), subtle border glow | Primary gold CTAs across hero/sections | `src/index.css`, `Buttons.tsx` | Adapted to GSS gold |
| 11 | `dooicons.vercel.app` | Consistent crisp geometric icon language | Service & industry iconography | `src/components/ui/ServiceIcon.tsx` (`lucide-react` single family) | Rejected mixing 2 icon sets; kept consistent `lucide-react` |
| 12 | `identik.design` | Brand-color discipline sampled from official logo | Entire design system | `DESIGN_SYSTEM.md`, `src/index.css` | Implemented |
| 13 | `sombra.design` | Layered atmospheric radial light & depth gradients | Hero & Security dark editorial bands | `HeroGuardian.tsx`, `SecurityShowcase.tsx` | Implemented |
| 14 | `before.click` | Interactive step flow & comparison presentation | QRT Signal Timeline, Housekeeping contrast slider | `QRTSignalTimeline.tsx`, `HousekeepingEditorial.tsx` | Implemented |
| 15 | `footer.design` | Oversized display brand wordmark + balanced multi-column footer | Site footer (`16`) | `src/components/layout/Footer.tsx` | Implemented |

*Rejected patterns:* Gaming-style neon cyber effects, fake CCTV telemetry readouts, 3D tilt on every card (kept flat/crisp where readability matters), and mixing incompatible icon stroke styles.
