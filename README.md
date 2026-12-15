# Raffaele Mastrorocco — academic website (Astro)

## Edit content
- All texts and lists: `src/data/site.ts`
- Home page text: `src/pages/home.astro`
- Entry page (big RM): `src/pages/index.astro`
- Photo: `public/photo.jpg` (replace with a larger version for sharper results)
- Shared box styles: `src/styles/box.css`; colours and fonts: `src/layouts/Base.astro`

## Run locally
    npm install
    npm run dev        # http://localhost:4321
    npm run build      # static site in dist/

## Publish on GitHub Pages
1. Create a repository and upload these files (without node_modules or dist).
2. Settings > Pages > Source: "GitHub Actions".
3. Every push to `main` publishes the site via `.github/workflows/deploy.yml`.
The address will be https://<username>.github.io/<repo>/ until you connect your own domain.
