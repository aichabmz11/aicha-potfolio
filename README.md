# Aicha — Portfolio

A premium, soft-feminine-minimalist personal portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    Header.jsx          nav + dark mode toggle
    Hero.jsx             intro + illustrated desk scene
    DeskIllustration.jsx  hand-built SVG illustration (animated coffee steam)
    About.jsx
    Skills.jsx
    Projects.jsx          "Car Showroom Platform" featured project
    Experience.jsx        timeline
    Certifications.jsx    placeholder cards
    Contact.jsx            form + contact details
    Footer.jsx
    Reveal.jsx             shared scroll-reveal animation wrapper
  hooks/
    useTheme.js            dark mode state + localStorage persistence
  App.jsx
  main.jsx
  index.css
tailwind.config.js         color tokens (rose, gold, cream, ink, bg, surface) + dark variants
```

## Where to personalize

- **Contact info**: `src/components/Contact.jsx` and `Footer.jsx` — swap in your real email, phone, GitHub, and LinkedIn URLs.
- **Project links**: `src/components/Projects.jsx` — add your live demo, GitHub repo, and case study URLs.
- **Certifications**: `src/components/Certifications.jsx` — replace placeholder cards as you earn certificates.
- **Colors/fonts**: `tailwind.config.js` (`colors`, `fontFamily`) — the palette is a set of named tokens so you can retune the whole site from one place.
- **Contact form**: currently shows a local success message on submit. Wire it up to a service like Formspree, EmailJS, or your own backend endpoint when ready.

## Notes

- Dark mode uses Tailwind's `class` strategy and persists via `localStorage`.
- Animations respect `prefers-reduced-motion`.
- Fully responsive: desktop, tablet, and mobile breakpoints are handled throughout.
