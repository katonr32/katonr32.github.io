# CLAUDE.md

The owner's public portfolio, <https://katonr32.github.io>: a static Astro site. `README.md` has the commands, where each kind of content lives, and how the CV and share image are regenerated.

## Public repository

Everything here is readable by anyone, pull requests and `NOTES.md` included. Never add client data, prices, phone numbers, credentials, real names in screenshots, or the location of the property in "Property control". Ask the owner before showing a new client or a new detail about one.

## Rules

- Plain CSS in `src/styles/global.css`, no framework. No cookies, trackers or requests to other sites.
- Texts state only what is true and checked. `src/data/jobs.ts` mirrors real schedules: change it only when that project's code changes.
- After changing career data, a project summary or the top of the home page, regenerate the PDF and the share image (`README.md`) and commit them.

## Checks

What CI runs, in order: `npm run format:check`, `npm run check`, `npm run build`, `npm test`. A green build is not a rendered page: look at the changed page in a browser, at phone width too.

## Workflow

- One branch and one pull request per task (**What / Why / Risk / Rollback**). The owner merges; a merge publishes the site. Rollback is a pull request that reverts it.
- **Handoff**: progress and testing go in the PR description (open a draft PR early). `NOTES.md` holds only what is still open across tasks, one line per item with `[owner]` or `[claude]`; delete an item when it is done. CI fails if it passes 100 lines.
