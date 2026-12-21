---
title: Prolex calculators
summary: Penalties, interest, inflation and court fees worked out under Moldovan rules, on a law firm’s public site.
order: 3
featured: true
client: Pro-Lex, Chișinău
role: Backend and most of the frontend, with interface work by two other developers in 2024
period: Since September 2023
stack: [Java 18, Spring Boot 3, MySQL, React 18, OAuth 2, iText, GitHub Actions]
link: { href: 'https://calc.prolex.md/', label: 'Open the calculator' }
cover: ../../assets/shots/prolex-calculator.png
coverAlt: Penalty calculator form in Romanian, with rate, currency, period, due dates and payments.
flow:
  - title: Official figures
    items: [National Bank base rates, National statistics inflation data]
  - title: Calculation service
    items: [Penalties and interest, Inflation, Court fees]
  - title: The user
    items: [Step-by-step result, PDF report, Saved calculations]
---

## The problem

Late-payment interest in Moldova depends on rates that change, partial payments, payment holidays
and periods excluded by law. Doing it by hand takes time, and the result has to stand up in front of
the other side.

## What I built

A public calculator and the service behind it, with an admin panel for the team that runs it.

- **Official figures, fetched automatically.** Base rates come from the National Bank of Moldova and
  inflation from the national statistics office.
- **Results that can be checked.** A detailed mode shows each period, rate and amount, and exports
  to PDF.
- **Accounts and payments.** Saved calculations, subscriptions, card payments and instant QR
  payments through a local bank.

## The hard part

Real people bring real files. Debts are imported from spreadsheets saved by different programs, with
different separators, date formats and column counts. The first version even turned away good files,
because Windows labels them differently when Excel is installed.

Now an import opens a preview. It shows what will be added and names every skipped row with
its line number and the reason, so nothing disappears without a word from a calculation someone is
going to sign.
