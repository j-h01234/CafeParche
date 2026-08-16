# CaféParche — Proyecto 1 de portafolio

Landing page de un solo scroll para el concepto "CaféParche", construida en Angular
con prerendering (build-time), sin servidor Node corriendo (`outputMode: static`).

## Cómo correrlo local

```bash
npm install
npm start          # ng serve, http://localhost:4200
```

## Cómo compilar (prerenderizado)

```bash
npm run build       # o: npx ng build
```

El sitio queda listo, ya prerenderizado, en `dist/cafeparche/browser`. Esa es la carpeta
que se sube al hosting — no hace falta correr ningún servidor.

## Pendientes antes de publicarlo

- [ ] **WhatsApp**: reemplazar el número placeholder `573000000000` en
      `src/app/components/contact/contact.ts` (y en cualquier otro CTA que agregues)
      por el número real, en formato `57XXXXXXXXXX`.
- [ ] **Fotos**: los bloques con texto tipo "foto: fachada" son placeholders
      (hero, menú, galería). Reemplazarlos por `<img>` con las fotos reales cuando
      las tengas, o por imágenes de stock si el negocio sigue siendo conceptual.
- [ ] **Optimización de fuentes**: en `angular.json`, la configuración de producción
      tiene `"fonts": false` porque este entorno de desarrollo no tiene salida a
      internet para descargarlas en build time. En tu máquina o en el pipeline de
      CI/CD (con internet normal), podés borrar esa línea para que Angular inlinee
      las fuentes de Google y gane un poco más de performance.
- [ ] **Dominio propio** (opcional, ~$12/año) si querés que se vea más serio en el
      portafolio.

## Deploy

Recomendado: **Netlify** o **Azure Static Web Apps** (no Vercel — su plan gratis
prohíbe uso comercial). Detalle completo de por qué y cómo, en
`contexto_construccion_proyecto1_rediseno.md` del proyecto de Claude.

- **Netlify**: conectar el repo de GitHub, build command `npm run build`,
  publish directory `dist/cafeparche/browser`.
- **Azure Static Web Apps**: se integra vía GitHub Actions; `app_location: "/"`,
  `output_location: "dist/cafeparche/browser"`, `app_build_command: "npm run build"`.
