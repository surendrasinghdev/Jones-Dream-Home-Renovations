# Jones Dream Home Renovations: website concept

Design concept, not the live website. Next.js + Tailwind CSS, exported as a static site.

```bash
npm install
npm run dev
```

`npm run build` writes the site to `out/`; that folder is published on the `gh-pages` branch. The preview is served from `/Jones-Dream-Home-Renovations`. For a real domain, build with `NEXT_PUBLIC_BASE_PATH=""`, connect the estimate form, and remove the concept line (`components/Header.tsx`) and `robots` (`app/layout.tsx`).
