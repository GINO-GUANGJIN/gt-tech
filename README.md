# GT Tech – Corporate Website

One-page website for **GT Tech (Growth Through Technology)**, built with React, Vite, plain CSS, Lucide React and Framer Motion. It is a static site: no backend, database or forms.

## Getting started

```bash
npm install
npm run dev      # local development at http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

Deploy the `dist/` folder to any static host (Netlify, Vercel, GitHub Pages, S3, cPanel, etc.). Asset paths are relative, so the site also works from a sub-folder.

## Updating content

| What | Where |
| --- | --- |
| Company name, tagline, contact details | `src/data/company.js` |
| Services, approach steps, strengths | `src/data/services.js` |
| Navigation links | `navLinks` in `src/data/company.js` |
| Colours, spacing, typography, radius | CSS variables at the top of `src/styles/global.css` |

### Contact details

Contact values in `src/data/company.js` currently hold placeholders in square brackets, e.g. `'[Email address]'`. Any value still in brackets counts as **not configured**: it shows as a muted placeholder, and the contact buttons stay inactive. Replace a value to switch it on:

```js
contact: {
  email: 'hello@yourdomain.com',   // enables mailto links
  phone: '+60 12-345 6789',        // enables tel: link
  whatsapp: '60123456789',         // digits only, enables wa.me link
  location: 'Kuala Lumpur, Malaysia',
},
```

"Let's Discuss Your Project" uses email first, then WhatsApp. "Contact Us" uses WhatsApp first, then phone, then email.

## Brand assets

- `src/assets/logo/gt-logo.png`, `gt-logo-large.png`: the supplied GT Tech logo with a transparent background, recoloured for dark backgrounds (navy → accent blue `#318CE7`, black arcs → light grey).
- `public/favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`: app icons built from the same logo.

## Project structure

```
src/
  assets/logo/        Brand images
  components/         Navbar, Hero, About, Services, Approach, WhyChooseUs,
                      Contact, Footer, BackToTop + helpers (Logo, Reveal, NetworkCanvas)
  data/               company.js, services.js
  styles/             global.css (design system), navbar, hero, sections, footer
  utils/scroll.js     Smooth in-page navigation with focus management
```

## Accessibility & performance notes

- Skip link, semantic landmarks, one `h1`, labelled sections, visible focus rings.
- Mobile menu: `aria-expanded`, focus trap, closes on Escape.
- Respects `prefers-reduced-motion`: the network canvas renders a static frame and reveal animations, orbit rings and floating chips are turned off.
- The hero canvas pauses when off-screen or when the tab is hidden, and its pixel ratio is capped at 2.
