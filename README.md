# Nishchal — Portfolio
```
npm install
npm run dev      # local
npm run build    # production (deploy /dist to Vercel/Netlify)
```
- **Videos:** edit `src/config/portfolioVideos.js` only (Drive file IDs, or set `src`/`embed`/`thumbnail` to MP4/cloud URLs). Every Drive file must be shared "Anyone with the link".
- **Profile, stats, socials, photo:** `src/data/profile.js`
- **Testimonials:** `src/data/testimonials.js` (remove `placeholder: true` for real ones)
- **Before/After:** set `beforeAfter.raw` / `.final` MP4 URLs to show the section.
- **Form:** set `VITE_FORM_ENDPOINT` (e.g. Formspree) in `.env`; otherwise it opens the visitor's email app.
