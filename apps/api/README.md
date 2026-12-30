# Grao API (`apps/api`)

Node.js + Fastify backend providing REST endpoints and WebSocket real-time communication for **Grao**.

## Module Structure (`src/modules/`)

- `auth/` — User authentication, session management, and access guards.
- `profiles/` — Practitioner profiles, workplace attributes, privacy-safe region coordinates, and feedback opt-in settings.
- `taxonomy/` — Work sector hierarchy (sector -> sub-domain -> role) and related-field adjacency graph.
- `search/` — Closest-practitioner matching combining domain relevance, keyword search, and PostGIS geographic proximity.
- `inquiries/` — Remote field inquiry creation, routing to matching practitioners, and threaded feedback responses.
- `messaging/` — Real-time 1:1 and peer-group chat over Fastify WebSockets backed by Redis Pub/Sub.
- `communities/` — Cross-field discussion spaces where practitioners collaborate to solve similar real-world problems.

## Supporting Directories

- `src/config/` — Environment validation, structured logging, PostgreSQL and Redis client setup.
- `src/plugins/` — Fastify plugins (WebSocket, CORS, rate limiting, OpenAPI/Swagger).
- `src/shared/` — Shared error classes, pagination utilities, and common middleware.
