# Daniel Checchia - Portfolio

Portfolio personale: full stack developer (Angular, Spring Boot, DevOps). Sito statico pubblicato su GitHub Pages dalla cartella `docs/`.

## Stack

- Angular 22 (componenti standalone per le sezioni, NgModule per i componenti legacy)
- TypeScript 6, SCSS con design token CSS custom properties
- Zero dipendenze UI esterne: animazioni native (IntersectionObserver, requestAnimationFrame, CSS)
- Font: stack Inter-first con fallback di sistema (vedi `src/styles.scss`)

## Struttura

```
src/app/
  core/            portfolio-data.ts (unica fonte dei contenuti), reveal.directive.ts, motion.ts
  layout           navbar (rail icone + scrollspy), footer (watermark codice)
  sections/        hero, profile, experience, skills, projects (carosello),
                   architecture (ecosistema tecnologico), neural (canvas), contacts (solo LinkedIn)
  aboutme, principal, projects, contacts, sidebar   legacy, non piu in template
docs/              output build, servito da GitHub Pages
```

## Sviluppo

```
npm install
npm start          # dev server su http://localhost:4200
```

## Build

```
npx ng build       # output in docs/
```

## Convenzioni

- Design: dark (#0a0e14), accenti ciano/blu/viola, mono solo per codice.
- Animazioni: sempre con cleanup, `prefers-reduced-motion` rispettato, nessun autoplay invasivo.
- Nessun CDN o font esterno: tutto locale.