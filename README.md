# Marketing Portfolio

An interactive marketing and digital-transformation portfolio from the Institute of Management, Nirma University (IMNU). It is built as a shareable studio for brand teardowns, competitive comparisons, and evidence-backed strategy — the kind of work recruiters, classmates, and collaborators can open in a browser and walk through.

**Live site:** [shrey-panwala.github.io/Marketing_Portfolio](https://shrey-panwala.github.io/Marketing_Portfolio/)

No install or build step. The portfolio is a single-page site: open `index.html`, or use the live link above.

## What it consists of

The site is a Marketing Major portfolio with a Digital Transformation & Analytics lens. Published work sits in a searchable archive, and each study opens as a full case view.

**Published now**

- **Soulflower: From Aromatherapy to Modern Beauty Science** — a brand-evolution study of Soulflower, from essential oils and handmade soaps into clinically studied haircare, modern actives, tiered pricing, quick commerce, and Amazon Global Selling.
- **Beyond the Herbal Label: Nat Habit vs. Just Herbs** — a primary evidence audit of ingredient disclosure, manufacturing visibility, and claim consistency, read against India’s Cosmetics Rules 2020 and the CCPA 2024 greenwashing guidelines.
- **Brand vs. Brand Scorecard Lab** — a side-by-side scorecard (online disclosure, source clarity, process visibility, claim consistency, brand momentum) with a radar chart and a written verdict.
- **Works archive** — filter by category, search brands and tags, and sort studies.
- **Theme & effects studio** — editorial color themes and optional motion, so the same research can be presented in more than one visual mood.
- **Profile** — academic focus (brand positioning, digital transformation, launch forecasting, counterfactual strategy) plus space for contact links.

New studies can be drafted in the browser with **+ Add Work**. The underlying content lives in `js/portfolio-data.js`.

## What is coming next

Several sections are already built into the site and will fill in as new work is published:

- **Alternative decisions** — counterfactual strategy notes: what a different marketing choice would have looked like at a specific moment.
- **Creative analogies** — lateral brand thinking that connects a category to an unexpected reference.
- **New product reviews and near-future impact** — launch write-ups that trace first-, second-, and third-order effects on consumers and competitors.
- **More brand audits and concept deep-dives** — additional Indian and global brands, plus shorter notes on marketing concepts.
- **Sharper profile and contact details** — a named bio, email, and LinkedIn so visitors can reach out directly from the page.

## Project structure

```
index.html              Page structure and sections
css/styles.css          Layout, themes, and motion
js/portfolio-data.js    Case studies, comparisons, and profile copy
js/app.js               Navigation, filters, scorecard, and case views
js/effects.js           Visual effects
```

## View it locally

Open `index.html` in a browser, or serve the folder if you prefer a local URL:

```bash
npx --yes serve .
```

Then share either the GitHub repository or the live site link.
