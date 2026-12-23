# New Day site (Astro + Bootstrap 5 + Decap CMS)

Pages built so far
- `/`      About Us (currently the index page)
- `/home`  Home (empty, design to come)
- `/admin` Content editor (Decap CMS)

## 1. Run it

Needs Node.js 22.12 or newer.

```bash
npm install
npm run assets      # downloads the real photos and logos from Figma
npm run dev
```

Open http://localhost:4321

`npm run assets` replaces the grey placeholder images in `public/assets/images`.
The Figma links last about 7 days. If it reports errors later, ask Claude to
fetch fresh links from Figma and update `BASE` in `scripts/download-figma-assets.mjs`.

## 2. Edit content with the CMS (on your computer)

Two terminals:

```bash
npm run dev     # terminal 1
npm run cms     # terminal 2
```

Then open http://localhost:4321/admin (no login in local mode).

| Section in the editor | Changes |
|---|---|
| Pages > About Us | All text, video link, team photo, partner and cause logos |
| Leadership Team | Add, edit, reorder team members, bios and photos |
| Site Settings | Menu links (also used in the footer), copyright, credit |

## 3. Folder structure

```
public/assets/
  css/   bootstrap.min.css (untouched), global.css (shared), about-us.css, home.css
  js/    bootstrap.bundle.min.js (untouched), global.js (shared), about-us.js
  fonts/ montserrat-variable.woff2
  icons/ arrow, close, play, linkedin ... (SVG)
  images/ logo.svg, group-photo.png, team/, partners/, causes/
src/
  layouts/Layout.astro     page shell: skip link, header, main, footer, scripts
  components/              Header, Footer, TeamCard, LogoRows
  pages/index.astro        About Us
  pages/home.astro         empty Home
  content/                 everything the CMS edits (pages, team, settings)
```

New page checklist: add `src/pages/<name>.astro`, `public/assets/css/<name>.css`
(page-only styles) and, if needed, `public/assets/js/<name>.js`; then pass
`pageCss="<name>"` to the Layout. Shared styles go in `global.css`.

## 4. Going live

1. Push to GitHub, connect the repo to Netlify or Cloudflare Pages
   (build command `npm run build`, output folder `dist`, Node 22.12+).
2. In `public/admin/config.yml` change `repo:` to your repository.
3. Set up editor login (GitHub OAuth proxy). See the earlier go-live guide.
4. Replace the dummy video link, check alt texts, set `site` in `astro.config.mjs`.
