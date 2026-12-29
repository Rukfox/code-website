# Rukfox Code Website

The public website for Rukfox Code, a local-first desktop IDE for coding agents. The application is maintained separately in a private repository.

## Development

Requires Node.js 20 or newer. No dependency installation is needed.

```sh
npm run dev
npm run check
```

Open http://127.0.0.1:4173 to preview the site. Set `PORT` to change the local port.

## Deployment

Deploy the contents of `dist/` to a static web host. The Node server is for local preview.

## Content

- `dist/` contains the page, styles, scripts, brand mark and workspace tour images.
- `dist/releases.json` supplies verified public download metadata. An empty manifest keeps downloads pending.
- `dist/benchmarks.json` contains reviewed public benchmark results. Keep it empty until results have been checked for accuracy and privacy.
- `tests/` validates release and benchmark display logic.

Only publish reviewed assets and metadata. Keep application source, credentials and private workspace data out of this repository.
