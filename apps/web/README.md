# Grao Web (`apps/web`)

Next.js (App Router) frontend for **Grao**.

## Planned Route Structure (`src/app/`)

- `(auth)/` — Sign-in, registration, and practitioner onboarding (capturing sector, role, workplace environment, and geographic region).
- `discover/` — Search and proximity discovery to find the closest practitioners for a searched line of work.
- `fields/` — Directory of work categories and sectors (agriculture, farming, energy, office operations, etc.).
- `inquiries/` — Create and browse remote field inquiries to gather authentic user feedback without traveling to survey.
- `messages/` — Real-time 1:1 conversations and peer problem-solving group chats.
- `profile/` — Practitioner profile management, work tags, region granularity, and inquiry availability settings.

## Supporting Directories

- `src/components/` — Reusable UI components specific to the web application.
- `src/features/` — Feature-scoped client hooks, state, and query helpers.
- `src/lib/` — REST API client, WebSocket client, and shared utilities.
