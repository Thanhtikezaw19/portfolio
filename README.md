# Portfolio

SvelteKit site, prerendered to static files and hosted on Cloudflare.

- Text and project details: `src/lib/content/en.ts` and `src/lib/content/ja.ts`
- Project names, colours, and logos: `src/lib/content/projects.ts`
- Languages: English at `/`, Japanese at `/ja`
- Colours and layout: `src/app.css`
- Clock on the home page: `src/lib/Clock.svelte`
- Yokohama skyline: `src/lib/Harbour.svelte`
- Project illustrations: `src/lib/art.ts`
- Domain: `cloudflare.config.ts`
- Security headers: `_headers` and `csp` in `vite.config.ts`

## Commands

```sh
npm install
npm run dev      # local development
npm run check    # type check
npm run build    # production build
npm run preview  # serve the production build
npm run deploy   # build, then deploy to Cloudflare
```
