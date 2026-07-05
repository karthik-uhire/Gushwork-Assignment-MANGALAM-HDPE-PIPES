# Mangalam HDPE Pipes — Landing Page

A fully responsive, production-quality landing page built with **vanilla HTML5, CSS3, and JavaScript** — no frameworks, no libraries, no build tools.

## How to Run

1. Open `index.html` directly in any modern browser (Chrome, Firefox, Safari, Edge).
2. No build step, no npm install, no server required.
3. For the best experience, serve locally with a simple HTTP server:
   ```bash
   # Python 3
   python -m http.server 8000

   # Node.js (npx)
   npx serve .
   ```
   Then open `http://localhost:8000` in your browser.

## Project Structure

```
/project-root
  ├── index.html          # Semantic HTML5 markup
  ├── styles.css          # All styling (BEM naming, CSS custom properties)
  ├── script.js           # All interactivity (IIFE, no global pollution)
  ├── /assets
  │     └── /images       # Product images, factory photo
  └── README.md           # This file
```

## Features

- **Sticky Header**: Slides in after scrolling past the hero section, using `IntersectionObserver` for performance.
- **Image Carousel**: Prev/next arrows, thumbnail navigation, touch swipe support, infinite loop.
- **Hover Zoom**: Pattern B magnifier — cursor-tracking zoom preview panel beside the image (desktop only, disabled on touch devices).
- **Manufacturing Process Tabs**: 8-step interactive tab switcher.
- **FAQ Accordion**: Expand/collapse with smooth animations.
- **Responsive Design**: Desktop (≥1280px), Tablet (768–1279px), Mobile (<768px).
- **Accessibility**: Semantic HTML, ARIA attributes, keyboard navigation, focus indicators.

## Design Tokens

All colors, spacing, and typography are centralized as CSS custom properties in `:root` at the top of `styles.css` for easy customization.

## Browser Support

- Chrome 80+
- Firefox 78+
- Safari 14+
- Edge 80+
