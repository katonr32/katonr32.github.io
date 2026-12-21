---
title: Astrolab
summary: My own platform for running Nova Dip IT, covering clients, projects and documents.
order: 4
featured: true
client: Nova Dip IT, my company
role: Everything, from the plan to the code
period: Since November 2026, in progress
stack:
  [
    Java 25,
    Spring Boot 4,
    Spring Modulith,
    PostgreSQL,
    Keycloak,
    React 19,
    TypeScript,
    OpenTelemetry,
  ]
cover: ../../assets/shots/astrolab-uploads.png
coverAlt: Document upload tray in Romanian, showing a quarantined file, an oversized archive, a duplicate contract and files still being scanned.
coverNote: A finished design screen with invented clients. The matching code comes later in the plan.
---

## Why I am building it

Contracts, handover papers and project notes for my clients live in too many folders. I want one
place for them, built properly enough to use every day and to share later with an accountant and
with clients.

## How I am going about it

Client work rarely allows this much preparation, so I am using my own product to do it in order:
goals, architecture, full design, then code.

- **Decisions are written down.** Nineteen short records explain what was chosen, what was rejected
  and why.
- **One backend, clear borders.** Each part of the system may only talk to the others through its
  public side, and a test fails if that rule is broken.
- **Design before screens.** Colours, type and spacing are defined once and generated for the code.
  Contrast is checked automatically.

## Where it stands

The design is finished and the technical base is under way: sign-in with two-step verification,
users and roles, an audit trail, virus scanning for uploads, and tracing that hides personal data.
Client and project screens come next. It is not in daily use yet.
