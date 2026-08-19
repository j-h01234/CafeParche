# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

CaféParche is a one-page (single-scroll) Angular landing page for a fictional café concept, built as
portfolio project 1. All UI copy is in Spanish. The site is prerendered at build time
(`outputMode: "static"` in [angular.json](angular.json)) and deployed as static files — no Node server
runs in production.

**Note on repo location**: the git root is this `cafeparche/` directory, one level below the outer
`cafeparche-angular` folder. Run all commands from here.

## Commands

Run from this directory (`cafeparche/`):

```bash
npm install
npm start                # ng serve, dev server at http://localhost:4200
npm run build            # ng build — production, prerendered output to dist/cafeparche/browser
npm run watch             # ng build --watch --configuration development
npm test                  # ng test — Karma/Jasmine, runs in Chrome
```

Run a single test file:

```bash
ng test --include=src/app/app.spec.ts
```

There is currently only one spec file ([src/app/app.spec.ts](src/app/app.spec.ts)); it is stale
(asserts an `h1` with "Hello, cafeparche" that no longer exists in [app.html](src/app/app.html)) and will fail if run.
No component under `src/app/components/` has tests yet.

## Architecture

- **Standalone components only** — no NgModules. Every component under `src/app/components/*` follows
  the same three-file pattern (`name.ts` + `name.html` + `name.css`) with an empty `imports: []` array
  and no inputs/outputs; they are self-contained, content-only sections.
- **Composition point**: [src/app/app.ts](src/app/app.ts) imports every section component and
  [src/app/app.html](src/app/app.html) lays them out in a fixed vertical order —
  Navbar → Hero → About → Menu → Gallery → Location → Contact → Footer. This order *is* the page.
  Adding a new section means creating a component under `src/app/components/` and wiring it into both files.
- **Data-in-component pattern**: components with repeated content define a local TS interface and an
  array literal directly on the class (see `MenuItem[]` in
  [src/app/components/menu/menu.ts](src/app/components/menu/menu.ts)) rather than fetching from a
  service — there is no backend and no HttpClient usage anywhere in the app.
- **Global styling**: CSS custom properties (color palette, fonts) are defined once in
  [src/styles.css](src/styles.css) (`--cream`, `--espresso`, `--pine`, `--pine-light`, `--ochre`,
  `--brick`, `--paper`, `--font-display`, `--font-body`, `--font-accent`) and consumed from each
  component's scoped `.css` file. Reuse these variables instead of hardcoding colors/fonts.
- **SSR/prerender scaffolding**: [app.config.ts](src/app/app.config.ts) is the client config;
  [app.config.server.ts](src/app/app.config.server.ts) merges in `provideServerRendering`; and
  [app.routes.server.ts](src/app/app.routes.server.ts) sets `RenderMode.Prerender` for every route
  (`**`). [src/server.ts](src/server.ts) (an Express SSR handler, also exposed via
  `npm run serve:ssr:cafeparche`) is Angular CLI boilerplate for on-demand SSR — since `outputMode` is
  `static`, the actual deploy path is fully prerendered static files in `dist/cafeparche/browser`, and
  this Express server is not part of that path.

## Known pending items (from README)

- The WhatsApp number in [src/app/components/contact/contact.ts](src/app/components/contact/contact.ts)
  is a placeholder (`573000000000`) and needs to be replaced with the real number.
- Several sections use text placeholders (`thumbLabel: 'foto: ...'`) standing in for real `<img>` content
  (hero, menu, gallery).
- `angular.json`'s production build has `optimization.fonts: false` because this dev environment lacks
  outbound internet access to inline Google Fonts at build time; safe to remove in an environment with
  normal internet access (e.g. CI).

## Deploy

Target is **Netlify** (build command `npm run build`, publish directory `dist/cafeparche/browser`) or
Azure Static Web Apps — not Vercel, whose free tier disallows commercial use.
