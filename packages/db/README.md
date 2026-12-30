# Grao Database (`packages/db`)

PostgreSQL + PostGIS schema migrations and starter seed data for **Grao**.

## Structure

- `migrations/` — Versioned SQL or ORM migrations covering:
  - PostGIS extension enablement (`CREATE EXTENSION IF NOT EXISTS postgis;`)
  - Practitioner profiles with spatial geography columns and `GIST` indexes
  - Work taxonomy nodes and related-field adjacency edges
  - Remote field inquiries, feedback responses, direct messages, and peer communities
- `seeds/` — Starter work-category datasets (agriculture, farming, energy, office operations, logistics, manufacturing, healthcare) and sample adjacency weights for local development.
