# Security and privacy

This is a localhost-only development prototype, not a production messaging service. Do not expose it to the internet or store private information.

## Current safeguards

- Listener binds to 127.0.0.1.
- Conversation membership checks for selected demo identities.
- Size limits, input checks, JSON serialization and escaping before HTML rendering.
- Static asset allowlist; basic CSP and content-type protections.

## Known gaps

- Demo identity can be selected by changing a query parameter; no actual authentication or session isolation.
- Message text, files and statuses are not encrypted at rest or end-to-end.
- Live notifications are broad update hints; presence is synthetic.
- No rate limiting, upload malware scanning, CSRF defense or production audit.
- JSON storage should be replaced for concurrent multi-server workloads.

Do not treat the message check icon as a verified read receipt; it indicates server storage. Report suspected issues privately to the repository maintainer.
