# Muhammad Aqeel

[Live portfolio](https://muhammadaqeel.dev/) built with Vue 3 and Vite.

## Development

Run `npm ci`, then `npm run dev`. Run `npm run build` for a static production build in `dist/` and `npm run preview` for a local check.

- `src/data.js` contains project links, highlights and profile content.
- `src/reports.js` calculates synthetic data for the [logistics](https://muhammadaqeel.dev/#logistics) and [helpdesk](https://muhammadaqeel.dev/#helpdesk) case studies. Both are browser-based reconstructions of Power BI work. Keep client data private.
- `src/components/WorkSection.vue` uses project IDs for shareable links. Keep these stable when editing titles.
- Fonts are bundled locally. Vite copies the public images and the three CV files into the build.

## Deployment

Serve the contents of `dist/` from the domain’s nginx web root. Back up the existing site first. Publish versioned assets before switching the HTML entry point and retain older assets for open tabs.
