---
title: Property control
summary: One live screen for the irrigation, lights and cameras of a large private property.
order: 1
featured: true
client: Private property, unnamed because it involves security cameras
role: Backend, frontend and deployment
period: Since November 2025
stack: [Java 17, Spring Boot 3, PostgreSQL, WebSocket, React 19, Leaflet, MediaMTX, GitHub Actions]
cover: ../../assets/shots/control-irrigation.png
coverAlt: Irrigation screen in Romanian, with one watering zone running, usage totals and a start or stop button on each zone.
coverNote: The real interface with invented zones and numbers.
flow:
  - title: Outside systems
    items: [Hydrawise irrigation, eWeLink switches, Camera recorder, Weather forecast]
  - title: One service
    items: [Its own record of every device, Weather rules, Alerts and event log]
  - title: Every open screen
    items: [Desktop, Installed phone app]
---

## The problem

Watering, lighting and cameras each came with their own app, account and idea of what was
happening. Nobody could see the whole property at once, and nothing in one system could react to
another.

## What I built

A single dashboard that controls real equipment. When a zone starts or a light is switched, the
server pushes the change to every open screen, so a command given on a phone shows up on the desktop
straight away.

- **Watering that reads the forecast.** Every hour the service compares low temperature, chance of
  rain and wind with limits the owner sets. If one is crossed, it pauses the zones, logs why and
  sends an email.
- **Energy in money, not just kilowatt-hours.** Consumption per device, compared with the previous
  week and month, at the owner's own tariff.
- **Video only while someone is watching.** Camera streams open on demand, so the media server
  rests when nobody is looking.
- **An installable app.** It goes on Android and iPhone home screens without an app store.

## The hard part

Each outside service has its own limits, units and surprises, and the dashboard still has to show
the truth.

One example: when someone paused a zone by hand, the app sent the end time in milliseconds, while the
irrigation service expected seconds. Each of those requests asked for a pause until roughly the year
58,000. Converting the number was easy. The rest of the fix matters more: the server now rejects any
end date in the past or more than a year away, and keeps its own record of each pause, because the
irrigation service no longer reports it.

## Keeping it running

The backend's 140 automated tests run on every change. A release goes live only after they pass,
and if the new version does not answer its health check, the previous one is put back automatically.
