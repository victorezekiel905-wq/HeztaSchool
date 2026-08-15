# Hezta Kidszone — Premium Multi-page Website

Premium, responsive multi-page website for **Hezta Kidszone & Comprehensive Junior School**, Nairobi, Kenya.

## Pages
- **index.html** — Home (hero, programs, features, stats, testimonials, CTA)
- **about.html** — Story, mission/vision/values, timeline
- **academics.html** — Detailed programs (Daycare, Playgroup, PP1, PP2, Grade 1–6, Skating, Creative Arts, After-Care) with CBC overview
- **admissions.html** — Application form, 4-step process, tips, WhatsApp shortcuts
- **gallery.html** — Image grid with lightbox
- **contact.html** — Contact card + OpenStreetMap embed + form

## Design System
- Typography: Montserrat (Google Fonts)
- Palette: Red `#C8102E` / White `#FFFFFF` / Dark Blue `#0A1F44`
- All font sizes use `clamp()` for fluid scaling (minimal, refined)
- CSS Grid + Flexbox layout, image alignment via `object-fit: cover`
- Reduced-motion support enabled

## Animations
- Preloader with pulse & loading bar
- Scroll-reveal with stagger using IntersectionObserver
- Hero parallax, floating blob shapes (`drift`, `bob`)
- Hover-lift cards (`translateY`, `scale`)
- Brand-mark shimmer + animated social widget ripples
- Marquee stripe + animated counters
- Smooth scroll, scroll-to-top

## Floating Social Widget
A vertical, branded social widget on every page linking to:
- Facebook (brand color hover)
- WhatsApp (color-coded button)
- Instagram (gradient hover)
- YouTube + TikTok

## Responsive
Breakpoints at 980 / 760 / 480px — collapsible mobile menu, fluid typography, optimized grid.

## How to run
Open `index.html` in any browser — no build step required.

© 2026 Hezta Kidszone · Nairobi, Kenya
