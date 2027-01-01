<p align="center">
  <img src="dist/mark.svg" alt="Rukfox fox mark" width="96" />
</p>

<h1 align="center">Rukfox Code</h1>

<p align="center"><strong>Your coding agents. One local IDE.</strong></p>

<p align="center">Official pre-release website</p>

Rukfox Code is a local-first desktop IDE for planning, building, and reviewing with coding agents. This repository contains the pre-release brand website. The desktop application and runtime are maintained separately in a private repository.

## Brand identity

- **Name** — Rukfox Code
- **Mark** — The Rukfox fox symbol in [dist/mark.svg](dist/mark.svg)
- **Palette** — Amber accents, charcoal surfaces, and warm white text
- **Voice** — Clear, technical, and focused on the developer workflow
- **Product preview** — Real Studio renderer captures using fictional workspace data

Use the supplied mark and the shared design tokens in [dist/site.css](dist/site.css) when extending the website.

## Development

Requires Node.js 20 or newer. No dependency installation is needed.

```sh
npm run dev
npm run check
```

Open http://127.0.0.1:4173 to preview the site. Set `PORT` to change the local port.

## Contact configuration

Set `contactDestination` in `dist/contact.js` to an owner-verified HTTPS contact page or mailto address before publication. Email requests include a pre-release testing access subject. Until configured, the page explains that contact details are unavailable. No address is assumed.

## Deployment

Run `npm run build` and deploy `site-output/` to a static host. The Node server is for local preview. The public page does not load release metadata or render downloads. The build excludes legacy release metadata.

## Google Analytics

Create a GA4 property and web stream for Rukfox Code. Set `GA_MEASUREMENT_ID` to its measurement ID (for example, `G-ABC1234567`) in the hosting environment before running `npm run build`. The build creates `site-output/` with the public site and its analytics script. An absent or invalid ID disables tracking.

On Vercel, set the variable under Project Settings → Environment Variables for Production, then redeploy. The measurement ID is visible in the browser when the tag runs. Configure any required consent controls and update the privacy notice before enabling tracking. Verify activity in GA4 Reports → Realtime.

For local preview, set `GA_MEASUREMENT_ID` in your shell before running `npm run dev`.

## Content

Workspace images show example data. `dist/benchmarks.json` contains curated public benchmark results. Keep it empty until measurements and privacy have been reviewed. Tests validate benchmark data, legacy release validation and pre-release page behavior.

Keep application source, credentials and private workspace data out of this repository.

## Studio imagery

The Studio tour uses the development working tree based on 647912c with a fictional workspace and simulated runtime responses. The captures contain no personal project or conversation history.
