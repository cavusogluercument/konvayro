<p align="center"><img src="public/icon.svg" width="84" alt="KONVAYRO"></p>

# KONVAYRO

**An original, real-time messaging web application prototype.**

[🇹🇷 Türkçe](README.tr.md) · [Architecture](docs/ARCHITECTURE.md) · [Security](SECURITY.md) · [Changelog](CHANGELOG.md)

![Version](https://img.shields.io/badge/version-0.1.0-6b5bdd)
![Node.js](https://img.shields.io/badge/Node.js-20%2B-43853d)
![Platform](https://img.shields.io/badge/platform-web-5064a8)

KONVAYRO implements familiar messaging workflows with its own violet-and-navy visual identity. It is an independent project and is not affiliated with WhatsApp or Meta.

> **Development preview:** runs only on localhost by default. Demo identities are not authenticated; no end-to-end encryption, actual online presence or audio/video calls. Do not use with private messages or expose it to the internet.

## Screenshots

Actual Chromium screenshots captured from the running application, using synthetic demo data.

![Desktop conversations](docs/screenshots/01-messages-desktop.jpg)

| Group conversations | New chat / group |
|---|---|
| ![Group](docs/screenshots/02-group-chat.jpg) | ![New](docs/screenshots/03-create-chat.jpg) |
| Contacts | Status feed |
| ![Contacts](docs/screenshots/04-contacts.jpg) | ![Statuses](docs/screenshots/05-status.jpg) |
| Status viewer | Settings |
| ![Status viewer](docs/screenshots/06-status-view.jpg) | ![Settings](docs/screenshots/07-settings.jpg) |
| Dark theme | File sharing |
| ![Dark](docs/screenshots/08-dark-theme.jpg) | ![Attachment](docs/screenshots/09-file-sharing.jpg) |

| Mobile inbox | Mobile conversation |
|---|---|
| <img src="docs/screenshots/10-mobile-inbox.jpg" width="280" alt="Mobile inbox"> | <img src="docs/screenshots/11-mobile-chat.jpg" width="280" alt="Mobile conversation"> |

## Features

- Direct messages and multi-person group conversations.
- Server-Sent Events for live message changes between separate browser contexts.
- Persistent JSON storage, unread counters, read actions and search filters.
- File attachments (up to 1 MB) and download.
- Text statuses that expire after 24 hours; emoji picker.
- Profile settings, demo account switching and light/dark themes.
- Responsive desktop and mobile interface.

## Quick start

Requires Node.js 20+. No runtime packages are required.

```sh
git clone https://github.com/cavusogluercument/konvayro.git
cd konvayro
npm start
```

Open **http://127.0.0.1:4173**. To test real-time messaging, open a second browser profile/private window, navigate to Settings, switch to Selin Yılmaz, and open the conversation with Demo Kullanıcı. Send a message from the original window; it will appear in the other one.

```sh
npm test
```

Screenshot automation (optional, requires Chromium and Playwright):

```sh
npm install --no-save playwright
npx playwright install chromium
npm run screenshots
```

Use `CHROMIUM_PATH` and `PLAYWRIGHT_MODULE` for custom Chromium/Playwright paths. The screenshot script launches an isolated temporary test database.

## Project structure

```text
public/            Responsive frontend, icon and stylesheet
src/               Node HTTP API and synthetic seed dataset
test/              API integration tests
scripts/           Browser smoke test and screenshot capture
docs/              Architecture and actual screenshots
.github/workflows/ Automated Node.js test workflow
```

## Roadmap

1. Authenticated accounts and secure session management.
2. Production database, encrypted transport, rate limiting and uploads.
3. Presence, delivery/read states and message editing.
4. WebRTC audio/video calling and notifications.
5. Independently audited end-to-end encryption and mobile clients.

See [SECURITY.md](SECURITY.md) for limitations. No license has been selected; public visibility alone does not grant unrestricted reuse.
