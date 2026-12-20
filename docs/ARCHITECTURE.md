# Architecture

## Components

- Browser: native modules, DOM rendering, responsive CSS and EventSource. Theme and demo identity are stored in localStorage.
- HTTP server: Node.js built-in HTTP module, bound to 127.0.0.1. Static asset allowlist, JSON API and content security policy.
- Persistence: JSON database, updated through a temporary-file rename. Intended for a single local process, not distributed deployments.
- SSE: a write sends an update event to connected clients; each client fetches its own conversation snapshot. Demo IDs select memberships; this is **not** authentication.

## API

All endpoints accept the query parameter `user` for choosing a synthetic demo identity.

| Method | Path | Input / behavior |
| --- | --- | --- |
| GET | /api/state | People, conversation snapshot, active stories and settings |
| GET | /api/events | SSE update notifications |
| POST | /api/messages | conversation, text, optional attachment {name,data} |
| POST | /api/conversations | members, optional group name |
| POST | /api/read | conversation |
| POST | /api/stories | text, expires after 24h |
| POST | /api/settings | name, status |

Attachments are stored as bounded base64 data URLs inside the JSON database. Production systems should store them separately and scan them for malware. All demo people and stories are synthetic. Writes are limited to the local test environment; no genuine authentication exists.

## Architecture flow

```mermaid
flowchart LR
 A[Browser A] -->|POST message| S[Node HTTP API]
 S -->|Atomic write| D[(JSON state)]
 S -->|SSE update hint| A
 S -->|SSE update hint| B[Browser B]
 B -->|GET state| S
```

## Environment

- `PORT`: server port, default 4173.
- `KONVAYRO_DB`: path for the local JSON state; default data/state.json.
- Delete the local data directory only if you intentionally want to reset the synthetic demo.
