# Uriel Duana — Portfolio

One-page portfolio for Uriel Duana, built around the "Porcelana" palette
(porcelain, taupe and violet). The light palette is fixed: the site looks the
same whatever the system color preference is.

## Stack

- React 18 + TypeScript
- Vite 4 (`base: "/portafolio/"`)
- Tailwind CSS 3 remains in the toolchain (design contract) but is not
  active: `src/index.css` has no `@tailwind` directives, so it emits no CSS
- `motion` for entrances, reveals and layer transitions
- `lenis` for smooth scrolling (anchor links keep working)
- `gsap` + ScrollTrigger for the pinned desktop layer stack
- Schibsted Grotesk, self-hosted through `@fontsource-variable/schibsted-grotesk`

## Commands

```bash
npm install
npm run dev
npm run build
npm run lint
npm run preview
npm run deploy
```

`npm run build` type-checks with `tsc` and emits the site to `dist/`.

## Structure

- `src/data/*.ts` — typed layers, projects, jobs, education and profile data.
- `src/components/` — header, hero, layer stack, marquee, experience,
  projects, about and contact sections.
- `src/index.css` — design tokens, layout and motion.
- `public/` — favicon and the downloadable CV.

## License

MIT.
