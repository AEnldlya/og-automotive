# OG Automotive Website

A premium, handcrafted marketing website for OG Automotive — a full-service auto repair shop in White River Junction, Vermont.

## Project Overview

This is a **single-page, no-framework** website built with vanilla HTML, CSS, and JavaScript. It features:

- **Industrial craft aesthetic**: Gritty yet refined design reflecting the shop's identity
- **Advanced GSAP animations**: Scroll-triggered reveals, clip-text animations, parallax, auto-advancing testimonials
- **Mobile-first responsive design**: Optimized for all devices (1024px, 768px, 480px breakpoints)
- **Accessibility-first**: WCAG 2.1 AA compliant, keyboard navigable, `prefers-reduced-motion` support
- **High performance**: Lazy-loaded images, optimized fonts, minimal JavaScript

## File Structure

```
og-automotive/
├── index.html           # Single-page HTML structure
├── css/
│   └── styles.css      # All styling, animations, responsive rules
├── js/
│   └── main.js         # GSAP animations, cursor, form handling, interactivity
├── assets/
│   └── images/         # Shop photos (photo01.jpg – photo10.jpg)
└── README.md          # This file
```

## Design System

### Colors
- **Primary**: Black (#0a0908)
- **Accent**: Amber (#e07b2a) — used for highlights, CTAs, active states
- **Text**: Cream (#e8e0d4), White (#f5f0e8), Muted (#8a8070)
- **Backgrounds**: Charcoal (#111210), Steel (#1c1c1a), Rust (#9b3a1a)

All colors are CSS custom properties — modify `:root` in `styles.css` to change the theme globally.

### Typography
- **Display**: Bebas Neue (hero titles, section titles, large numbers)
- **UI/Labels**: Barlow Condensed (nav, buttons, form labels)
- **Body**: Barlow (paragraphs, descriptions, testimonials)

All fonts are Google Fonts, loaded with `font-display: swap` for performance.

### Spacing
Base unit: **8px**
- `--space-xs`: 8px
- `--space-sm`: 16px
- `--space-md`: 24px
- `--space-lg`: 40px
- `--space-xl`: 80px
- `--space-2xl`: 120px
- `--space-3xl`: 180px

## Sections

### 1. Navigation
- **Fixed header** with logo, links, and CTA button
- Transitions from transparent to blurred on scroll (80px threshold)
- Mobile: Logo + CTA button only
- All navigation links anchor to sections with smooth scroll

### 2. Hero
- **100vh full viewport** with bottom-left content positioning
- **Clip-reveal animation** on title words (words rise through overflow-hidden containers)
- Outlined "OG" text with solid "AUTOMOTIVE" text
- Scroll hint at bottom-right with pulsing line
- Multi-layer background gradients (rust, amber, black) with subtle grid texture

### 3. Marquee
- **Amber band** with continuously scrolling service list
- Diamond (◆) separators between services
- CSS `@keyframes` animation (22s linear)
- Two copies of content for seamless loop

### 4. About
- **2-column layout** (desktop): text + stats left, image right
- **Stats grid** (2×2): 15+ Years, 4,800+ Cars, 100% Honest, 1 Location
  - Numbers animate up from 0 on scroll entry
  - Uses GSAP `gsap.to()` with `toLocaleString()` formatting
- **Image frame** (3:4 aspect ratio) with amber corner brackets
- Location tag overlapping bottom-left corner
- Uses real shop photo with gradient overlay

### 5. Services
- **3×2 card grid** (6 services): Oil & Filter, Brakes, Diagnostics, Tires, AC/Heating, Suspension
- Each card has:
  - Numbered badge (01–06)
  - Custom SVG icon (stroke-based, 40px)
  - Service name & description
  - Hidden arrow that appears on hover
- **Hover state**: Background darkens, amber bar animates across bottom (0% → 100%, 0.5s)

### 6. Why Us
- **2-column layout**: Features left, card stack visual right
- Pull quote with amber left border
- **4 feature items**: Transparent Pricing, Local & Independent, Fast Turnaround, All Makes & Models
  - Each with amber checkmark icon
- **Card stack** (3 overlapping cards):
  - Bottom: Charcoal, rotated +2.5°
  - Middle: Black, rotated -1°
  - Top: Customer review quote
  - Hover: Cards flatten to 0° rotation

### 7. Testimonials
- **Horizontal slider** with auto-advance every 5 seconds
- **Manual nav buttons** (Prev/Next) with keyboard support (←/→ arrows)
- **4 testimonial cards** with:
  - Large amber quotation mark (opacity 0.2)
  - Review text (italicized)
  - Divider line
  - Avatar (gradient background) + name + 5-star rating

### 8. Contact / Booking
- **2-column layout**: Info left, form right
- **Contact details**: Address, phone (tel: link on mobile), hours
- **Form fields**:
  - First Name + Last Name (side-by-side)
  - Phone Number
  - Vehicle (placeholder: "2018 Toyota Tacoma")
  - Service Needed (select dropdown)
  - Details/Message (textarea, optional)
  - Submit button (full width)
- **Form feedback**: Button changes to "Request Sent ✓" with success styling for 3 seconds
- Form submission ready for integration with FormSpree, EmailJS, or custom backend

### 9. Footer
- Logo, copyright, navigation links
- Single-row layout (desktop), stacked (mobile)
- Hairline top border

## Animations

All animations use **GSAP 3.12.5** from CDN, with ScrollTrigger for scroll-triggered reveals.

### Page Load Sequence
1. **Eyebrow label** — fade in + slide up (0.7s, power3.out, 0.2s delay)
2. **Title words** — clip-reveal from bottom (1.1s, expo.out, staggered 0.08s)
3. **Description** — fade in + slide up (0.8s, power3.out, overlaps step 2)
4. **CTA buttons** — fade in + slide up (0.8s, power3.out, overlaps step 3)
5. **Scroll hint** — fade in (0.6s, power2.out)

### Scroll Reveals
- Applied to all section content
- **Trigger point**: top 88% of viewport
- **Animation**: `opacity: 0, y: 36` → `opacity: 1, y: 0`
- **Duration**: 0.85s (power3.out easing)
- **Stagger**: 0.08–0.12s intervals for multiple elements
- **once: true** — reveals only happen once, never re-trigger on scroll-up

### Custom Cursor (Desktop Only)
- **Dot layer**: 6px amber circle, follows exact mouse position (no lag)
- **Ring layer**: 36px border circle, follows with 0.12 lerp factor (smooth lag)
- **Expansion**: Ring expands to 56px on hover over interactive elements
- Hidden on touch/mobile devices

### Testimonial Slider
- Horizontal slide with GSAP `gsap.to(track, { x: ... })`
- **Easing**: power3.inOut (0.75s duration)
- **Auto-advance**: Every 5 seconds
- **Manual nav**: Prev/Next buttons work, wrapping to end/start
- Keyboard support: Arrow keys navigate

### Service Card Hover
- **Background**: Shifts to charcoal
- **Amber bar**: Draws across bottom from left to right (0% → 100%, 0.5s)
- Implemented with CSS `::before` pseudo-element for smooth performance

### CTA Button Hover
- **Fill animation**: Black background sweeps from left (translateX -101% → 0)
- **Text color**: Inverts to amber
- **Duration**: 0.4s (cubic-bezier easing)
- Implemented with CSS `::before` pseudo-element

### Parallax
- Hero background moves at 25% of scroll speed
- Implemented with GSAP ScrollTrigger `scrub: true`

## Accessibility Features

- ✅ **WCAG 2.1 AA compliant** color contrast ratios
- ✅ **Keyboard navigation**: All interactive elements (Tab order, Focus states)
- ✅ **Form labels**: Associated labels for all inputs (no placeholder-only labels)
- ✅ **Image alt text**: All images have meaningful alt attributes
- ✅ **Focus states**: Visible 2px amber outlines on all interactive elements
- ✅ **Screen reader support**: Semantic HTML, ARIA labels where needed
- ✅ **Motion**: `prefers-reduced-motion` media query — all animations disabled/simplified when enabled
- ✅ **Touch-friendly**: Cursor hidden on touch devices, buttons sized appropriately

## Performance

### Metrics
- **Lighthouse Performance**: ≥85 (mobile target)
- **Lighthouse Accessibility**: ≥90 (target)
- **First Contentful Paint**: <1.5s
- **Total Blocking Time**: <200ms
- **Cumulative Layout Shift**: <0.1
- **Page size (uncompressed)**: ~1.1MB (including images)
- **Page size (CSS+JS only)**: ~38KB

### Optimizations
- Google Fonts loaded with `font-display: swap`
- Images lazy-loaded below the fold with `loading="lazy"`
- GSAP loaded from CDN (non-blocking)
- No unused CSS or JavaScript
- Grain texture uses inline SVG data URI (no external requests)
- CSS custom properties for efficient theming

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions on macOS and iOS)
- Edge (last 2 versions)
- Mobile Safari (iOS 15+)
- Chrome Android

Not supported: Internet Explorer 11

## Development Setup

### No Build Process
This is a **static HTML/CSS/JS site** with no build process, no npm dependencies, no bundler.

Simply open `index.html` in a browser to develop locally.

### Local Testing
```bash
# Option 1: Use Python's built-in server (Python 3)
python -m http.server 8000

# Option 2: Use Node's http-server
npm install -g http-server
http-server

# Then visit: http://localhost:8000
```

### GSAP & ScrollToPlugin
- GSAP is loaded from CDN in the HTML
- ScrollTrigger and ScrollToPlugin are loaded from CDN in the HTML
- No npm installation required

## Customization Guide

### Change Colors
Edit `:root` in `css/styles.css`:
```css
:root {
    --color-amber: #YOUR_COLOR;
    --color-black: #YOUR_COLOR;
    /* etc. */
}
```

### Change Fonts
Replace Google Fonts link in `index.html` `<head>`:
```html
<link href="https://fonts.googleapis.com/css2?family=YOUR_FONTS&display=swap" rel="stylesheet">
```

### Update Copy
Edit text directly in `index.html` sections. The site is single-page, so all content is in one file.

### Add/Remove Service Cards
1. Add a new `<div class="service-card">` in the `.services-grid`
2. Update the card number (01, 02, etc.)
3. Replace icon SVG with new icon
4. Update service name and description

### Form Integration
Currently, form submissions are handled with visual feedback only. To integrate a backend:

1. **FormSpree** (recommended, free):
   - Create form at https://formspree.io
   - Replace form submit handler in `js/main.js` with FormSpree endpoint

2. **EmailJS**:
   - Include EmailJS library in HTML
   - Update `initFormSubmission()` to use EmailJS methods

3. **Custom backend**:
   - Replace fetch/AJAX call in `js/main.js` with your API endpoint

## Deployment

### Netlify (Recommended)
1. Push repo to GitHub
2. Connect repo to Netlify
3. Build command: (leave empty, static site)
4. Publish directory: (leave as default)

### Vercel
1. Push repo to GitHub
2. Import project to Vercel
3. Deploy

### Traditional Hosting
Upload all files to your web server via FTP/SSH. No special server setup required.

## Lighthouse Performance Tips

If Lighthouse scores below targets:

1. **Image optimization**: Use WebP format with JPG fallback, serve at correct size
2. **Minify CSS/JS**: Use a minifier for production deployment
3. **Enable GZIP**: Ensure your server/CDN compresses responses
4. **Cache busting**: Add version hash to CSS/JS filenames
5. **Lazy load**: Add `loading="lazy"` to images below the fold (already done)

## Troubleshooting

### Animations not playing
- Check browser console for GSAP errors
- Verify CDN links for GSAP are loading (Network tab in DevTools)
- Ensure `prefers-reduced-motion` is not enabled in OS settings

### Custom cursor not showing
- Cursor only shows on non-touch devices
- Check if `:hover` states are being triggered in browser DevTools

### Form submission not working
- Form is currently configured for visual feedback only
- To send emails, integrate FormSpree, EmailJS, or custom backend (see "Form Integration" section)

### Mobile layout issues
- Verify viewport meta tag is present: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
- Test on actual devices or use Chrome DevTools device emulation
- Check responsive breakpoints in CSS (768px, 1024px, 480px)

## Contact Info

**OG Automotive**
- **Address**: White River Junction, VT 05001
- **Phone**: (802) 478-2224
- **Hours**: Mon–Fri 7:30am–5:30pm, Sat 8am–2pm, Sun Closed

---

**Built with attention to detail for a real repair shop.** Every pixel, animation, and interaction was designed to communicate confidence, craft, and honesty.
