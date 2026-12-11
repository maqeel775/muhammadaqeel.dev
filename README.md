# muhammadaqeel.dev

Personal portfolio site for Muhammad Aqeel, blockchain developer and crypto exchange QA engineer.
Live at **https://muhammadaqeel.dev**.

Built with **Vue 3** and **Vite**.

## Structure

- `src/data.js` holds all the content: projects, experience, skills, education and links.
- `src/components/` has one Vue component per section of the page.
- `src/style.css` holds the shared colour tokens, type and buttons.
- `cv/` and `fonts/` are static files served as they are.

## Run locally

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

## Deploy

The server pulls this repo, runs `npm run build` and serves `dist/` with nginx.
