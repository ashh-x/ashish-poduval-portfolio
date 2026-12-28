# Portfolio Visual Assets

This directory holds optional personal photography and project preview images.
None are invented automatically—the site renders art-directed placeholders until you supply real assets.

## How to add your assets

1. **Hero Portrait**
   - Save your transparent/cutout or clean editorial portrait as `public/images/portrait.png`
   - Update `HERO_DATA.portraitImageSrc` in `src/data/portfolio.ts` to `"/images/portrait.png"`.

2. **Section 01 — The Beginning (Education & Athletics)**
   - Save photos (optional) as `public/images/beginning-education.jpg` and `public/images/beginning-athletics.jpg`
   - Update `BEGINNING_DATA.visualFrames[0].imageSrc` and `[1].imageSrc` in `src/data/portfolio.ts`.

3. **Section 03 — Project Previews (NOCAP, Buildora, Project Alpha)**
   - Save previews (optional) as `public/images/nocap-preview.png`, `public/images/buildora-preview.png`, `public/images/alpha-preview.png`
   - Update each project's `previewImageSrc` in `src/data/portfolio.ts`.

4. **Section 06 — Contact Links**
   - Update `CONNECT_DATA.links` in `src/data/portfolio.ts` with your real `email`, `githubUrl`, `linkedinUrl`, and optional `instagramUrl`.
