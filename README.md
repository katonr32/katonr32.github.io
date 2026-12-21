# katonr32.github.io

The portfolio of Dumitru Vataman, published at <https://katonr32.github.io>.

Built with [Astro](https://astro.build) and plain CSS. Every page is static HTML; the only script
keeps the 24-hour strip on the home page at the current time. No cookies, no trackers, no requests
to other sites.

## Run it

Needs Node 22.12 or newer.

```bash
npm ci
npm run dev
```

| Command           | What it does                                             |
| ----------------- | -------------------------------------------------------- |
| `npm run build`   | Builds the site into `dist/`                             |
| `npm run preview` | Serves the built site                                    |
| `npm run check`   | Type-checks pages and content                            |
| `npm test`        | Tests the built site (run `npm run build` first)         |
| `npm run format`  | Formats every file                                       |
| `npm run assets`  | Regenerates the CV as PDF and the share image, see below |

The tests need Playwright's Chromium once: `npx playwright install chromium`.

## Change the content

- **Projects:** one Markdown file each in `src/content/work/`. `order` sets the position and
  `featured` puts a picture on the home page.
- **Jobs on the 24-hour strip:** `src/data/jobs.ts`. They mirror real schedules, so change them only
  when the project's own code changes.
- **Experience, education and skills:** `src/data/career.ts`, shared by the About page and the CV.
- **Contact links:** `src/data/site.ts`.

After changing the career data, a project summary or the top of the home page, regenerate the PDF and
the share image and commit them:

```bash
npm run build
npm run preview
npm run assets
npm run preview -- stop
```

`npm run preview` may keep the terminal busy; if so, run `npm run assets` in a second one and stop the
preview with Ctrl+C.

## Rules for this repository

It is public. Never commit client data, prices, phone numbers, credentials or real names in
screenshots, and never say where the property in "Property control" is.

## Publishing

A push to `main` runs the checks in `.github/workflows/site.yml` and then publishes. Pull requests run
the same checks without publishing.
