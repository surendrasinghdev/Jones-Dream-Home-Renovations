# Jones Dream Home Renovations site

Next.js (static export) + Tailwind CSS + TypeScript. Design concept for Greg Jones, Maryville, TN.

- `npm run dev` for local work. `npm run build` writes `out/`, published to the `gh-pages` branch (with a `.nojekyll` file). Live at https://surendrasinghdev.github.io/Jones-Dream-Home-Renovations/
- Text, services, during/after pairs, posts and contact details live in `lib/data.ts`; reviews in `lib/reviews.json`; gallery captions in `lib/photos.json`; photos in `public/img`.

## Content rules
- Only photos of Greg's own work (current ones are from his Google listing). Label any placeholder as a sample.
- Only real reviews, word for word.
- Never write "licensed, bonded or insured", "free estimates" or an email address: none is confirmed.
- Keep the concept line at the top and `noindex`.

## Design
- `brand` (#245cac) is the logo's roof blue; `sky` is for text and icons on dark backgrounds. The logo's rust color appears only in the logo.
- Selects use `Field select`, never the browser arrow. Services opens a mega menu on desktop. Links to other sites open in a new tab.
- Phones keep the fixed Call button. Footer ends with "Developed by Surendra", with no gap below it.
