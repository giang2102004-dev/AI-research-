# Net Zero or AI Supremacy? (GreenCompute website)

Interactive companion site for the report *Net Zero or AI Supremacy? Carbon, Water and Permitting Gaps in
Indonesia's AI-Driven Data-Centre Expansion* (NCHU, On the Path to Net Zero Transition).

Built with Next.js 15 (static export), React 19 and TypeScript. No database and no server code: the build is a
folder of plain HTML, CSS and JS that runs on any web host.

| Page | What it does |
| --- | --- |
| `/` | Landing page (Design A): animated landscape hero with the A/B/C phone, tools, numbers |
| `/simulator/` | Pipeline simulator: size, load factor, PUE, WUE and grid factor; TWh, Mt CO₂ and water |
| `/scorer/` | GreenCompute v3 scorer with gates, pillars and the v2 loophole stress test |
| `/registry/` | Disclosure registry: what nine Jakarta-area and Batam facilities publish |
| `/report/` | The full study: issue, research question, burden, hidden carbon, DPSIR, permitting, recommendations |
| `/methodology/` | Formulas, parameter status, corrections from v2 and numbered references |

## 1. Before you publish: edit these

- `lib/site.ts`: team names (`team`), optional contact email, and `url` (your live domain).
- `lib/model.ts`, `EF_PRESETS`: the 0.76 t/MWh JAMALI factor is a **placeholder**. Replace it when you find the
  official ESDM factor, and update its `status` text.
- `lib/sources.ts`: add or fix references. Citation numbers on every page update automatically.

## 2. Run it on your computer

```powershell
npm install
npm run dev
```

Open http://localhost:3000. Other commands:

```powershell
npm test          # checks the model numbers and the 5 GreenCompute test cases
npm run build     # writes the finished site to the out/ folder
npm start         # serves out/ at http://localhost:3000
```

## 3. Push to GitHub

Create an empty repository on github.com (no README), then in this folder:

```powershell
git init
git add .
git commit -m "GreenCompute website"
git branch -M main
git remote add origin https://github.com/YOUR-NAME/greencompute-site.git
git push -u origin main
```

## 4. Deploy on Hostinger

### Option A: upload the static files (works on every plan)

1. Run `npm run build`. The site is now in `out/`.
2. In hPanel open **Websites → Manage → File Manager**, go to `public_html`, delete the default `default.php`.
3. Upload **the contents** of `out/` (not the folder itself) into `public_html`. Zipping `out/`, uploading the zip and
   using **Extract** is fastest.
4. Visit your domain. For updates, rebuild and upload again.

### Option B: Node.js web app with GitHub auto-deploy (Business or Cloud plans)

1. In hPanel choose **Websites → Add website → Node.js Apps → Import Git repository** and connect GitHub.
2. Pick this repository and branch `main`.
3. Framework: **Next.js** (or Other). Build command `npm run build`, output directory `out`, Node 20 or newer.
4. Deploy. Every push to `main` rebuilds the site.

Hostinger's menus change from time to time; if a label differs, look for "Node.js" or "Git" in hPanel.

### After deploying

- Turn on the free SSL certificate in hPanel (**Security → SSL**).
- Put the live URL in `lib/site.ts` (`url`) and rebuild.
- Make a QR code of the URL for the pitch slide and poster.

## 5. Data rules this site follows (v3)

- Uses only the corrected v3 evidence. The untraced 753/422 g/kWh factors, "2,000 MW of IT load", Mytton as a
  benchmark, Xiao's savings credited to liquid cooling, zero-carbon geothermal and "close to zero" wording are removed.
- 2,000 is shown as ≈1,990 MVA of grid connections, a comparison point only.
- Scenarios are illustrative, not forecasts. Weights and cut-offs in GreenCompute are proposed design choices awaiting
  expert validation.
