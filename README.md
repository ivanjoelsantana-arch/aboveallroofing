# Above All Roofing & Exteriors

Website for Above All Roofing & Exteriors Inc., Winnipeg.

Live: https://aboveallroofing.vercel.app

Every push to `main` is built and published by Vercel automatically.

## Editing

| What | Where |
|---|---|
| All words, reviews, phone, hours, quote form address | `site-kit/site.config.mjs` |
| Page layout | `site-kit/templates/above-all.mjs` |
| Styles | `site-kit/templates/above-all.css` |
| Animations and behaviour | `site-kit/templates/above-all.client.js` |
| Photos, clips and logos | `site-kit/work/above-all/` |
| Smaller clips for phones and tablets | `site-kit/work/above-all/video/m/` (same file names, 720 px wide) |

## Preview on your computer

```bash
node site-kit/build-above-all.mjs
python3 -m http.server 8767 --directory site-kit/dist
```

Then open http://localhost:8767/above-all/

Company name, logo, photos, footage and reviews belong to their respective owners. The site engine is MIT licensed (see `site-kit/LICENSE`).
