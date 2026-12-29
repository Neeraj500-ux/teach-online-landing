# Teaching landing page
Run: `npm install`, `npm run dev`. Build: `npm run build` (output `dist/`). Vercel/Netlify: framework Vite, output `dist`.

## Before launch
- `src/config.js`: brand, logo, login URL, form endpoint, contacts, social and legal links.
- Form: endpoint must accept a multipart POST (with CORS) and return 2xx. Without it nothing is sent.
- Images are placeholder illustrations: replace `src/assets/images/*.svg` with licensed photos (update imports).
- Client to confirm: earnings structure, recurring charges, onboarding steps, categories, and the "free" claims.
- Set og:url and og:image in index.html once the domain and share image exist.
