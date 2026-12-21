---
title: Logistics accounting
summary: A US trucking company’s weekly pay sheets, invoices and rebates, filled in overnight instead of by hand.
order: 2
featured: true
client: 4 Way Logistics, Illinois
role: Backend, frontend and deployment
period: Since March 2026
stack: [Ruby on Rails 8, PostgreSQL, Sidekiq, Redis, Selenium, React 19, TanStack Query, Playwright]
cover: ../../assets/shots/ledger-sheet.png
coverAlt: Weekly sheet with drivers in rows and days in columns, showing amounts, mileage, totals and rate per mile.
coverNote: The real interface with test drivers and invented amounts.
flow:
  - title: Every night
    items: [A finance partner’s web portal]
  - title: Background jobs
    items: [Read the new entries, Skip what is already stored, Match entries to loads]
  - title: The office
    items: [Editable weekly sheets, Rebate work queue, Search and exports]
---

## The problem

Driver pay, invoices and rebates were kept by hand in spreadsheets, while many of the figures sat on
a partner's website. With that much copying, one missed or doubled row changes the totals.

## What I built

A platform that collects the data itself and gives it back in a form the team already knew.

- **A nightly sync** opens the partner's portal in a real browser, reads the new entries and stores
  them, with a history of every run.
- **Sheets that still feel like a spreadsheet.** Drivers, days, mileage and rate per mile, editable
  in place, with edit history on each cell and a marker when a colleague is working in the same one.
- **A queue for rebates that need attention,** plus search, exports and separate access levels for
  managers, dispatchers and the night shift.

## The hard part

A sync that runs unattended has to be safe to run twice. Each entry gets a fingerprint made from its
date, reference and amount, and the database refuses a second copy. If a night fails halfway, the
sync can simply run again: only the missing rows are added.

The other challenge was redesigning everything around the sheets without disturbing them. People
work in those grids all day, so automated checks compare their layout and styles on every change and
block it if anything moved.

## Keeping it running

About 1,500 automated tests cover the platform. I host it, watch it and keep extending it with the
people who use it.
