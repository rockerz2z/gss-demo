# Components & Motion Patterns Used — The Protection Grid

**GSS Security and Facility Management Services**

| # | Component / Pattern | File | Origin / Reference | Purpose |
|---|---|---|---|---|
| 1 | `BrandedIntro` | `src/components/protection-grid/BrandedIntro.tsx` | `prompt-motion.com` | 1.5s once-per-session gold arc reveal with Skip button |
| 2 | `HeroGuardian` | `src/components/protection-grid/HeroGuardian.tsx` | `motionsites.ai`, `sombra.design` | Layered alpha-channel cutout + atmospheric lighting + 3D backdrop |
| 3 | `HeroProtectionGridScene` | `src/components/three/HeroProtectionGridScene.tsx` | Three.js / R3F / Drei | Interactive 3D commercial towers, gold perimeter rings, grid floor & particles |
| 4 | `RevealText` | `src/components/ui/MotionPrimitives.tsx` | `reactbits.dev` (`SplitText` pattern) | Masked line-by-line display headline reveal |
| 5 | `SectionReveal` | `src/components/ui/MotionPrimitives.tsx` | `motionsites.ai` | Calm scroll-triggered editorial fade & rise |
| 6 | `ImageMaskReveal` | `src/components/ui/MotionPrimitives.tsx` | `prompt-motion.com` | Clip-path image reveal with subtle hover zoom |
| 7 | `SpotlightCard` | `src/components/ui/MotionPrimitives.tsx` | `reactbits.dev` (`SpotlightCard` pattern) | Cursor-tracking gold radial spotlight glow |
| 8 | `MagneticWrap` | `src/components/ui/MotionPrimitives.tsx` | `reactbits.dev` (`Magnet` pattern) | Restrained spring pull on primary CTAs |
| 9 | `btn-shimmer` | `src/index.css`, `Buttons.tsx` | `uiverse.io` / `21st.dev` | Diagonal gold sheen hover sweep on primary CTAs |
| 10 | `AboutEditorial` + marquee | `src/components/protection-grid/AboutEditorial.tsx` | `posts.design`, `prompt-motion.com` | Oversized editorial type + continuous kinetic marquee |
| 11 | `CoreServicesBento` | `src/components/protection-grid/CoreServicesBento.tsx` | `bentogrids.com` | 6-card asymmetrical full-bleed photo Bento grid |
| 12 | `SecurityShowcase` tabs | `src/components/protection-grid/SecurityShowcase.tsx` | `21st.dev` | Interactive 6-tab switcher + floating perimeter callouts |
| 13 | `QRTSignalTimeline` | `src/components/protection-grid/QRTSignalTimeline.tsx` | `before.click` | 6-stage interactive escalation bar with animated pulse |
| 14 | `ApartmentShowcase` | `src/components/protection-grid/ApartmentShowcase.tsx` | `21st.dev` | 5-layer residential capability selector |
| 15 | `HousekeepingEditorial` slider | `src/components/protection-grid/HousekeepingEditorial.tsx` | `before.click` | Interactive drag contrast concept slider |
| 16 | `TechnicalBuilding3D` + `FacilitySystemsScene` | `src/components/three/FacilitySystemsScene.tsx` | Three.js / R3F / Drei | Interactive 3D isometric cutaway building with 6 selectable floor slabs |
| 17 | `AmenitiesGallery` | `src/components/protection-grid/AmenitiesGallery.tsx` | `pixlpin.com` | Asymmetric multi-ratio photo gallery |
| 18 | `IndustriesHorizontal` | `src/components/protection-grid/IndustriesHorizontal.tsx` | `motionsites.ai` | Full-bleed horizontal snap carousel with arrow & swipe controls |
| 19 | `WorkingProcessScroll` | `src/components/protection-grid/EditorialLowerSections.tsx` | `motionsites.ai` | Scroll-driven Framer Motion progress rule (`01–05`) |
| 20 | `FAQAccordion` & `Footer` | `FAQAccordion.tsx`, `Footer.tsx` | `21st.dev`, `footer.design` | Accessible ARIA accordion & oversized `GSS` editorial footer |
| 21 | `Header` mega-menu | `src/components/layout/Header.tsx` | `60fps.design`, `21st.dev` | Transparent-to-sticky transition, Services mega-menu & mobile drawer |
| 22 | `ContactForm` | `src/components/sections/ContactForm.tsx` | Accessible validation | Multi-service form with transparent `mailto:` + clipboard fallback |

All animations run through `framer-motion` / CSS keyframes inside `<MotionConfig reducedMotion="user">`. Three.js scenes are lazy-loaded behind `WebGLBoundary` with responsive static fallbacks.
