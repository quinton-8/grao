# Contributing to Grao

Thank you for your interest in contributing to **Grao**! This document outlines conventions for developing features, extending the work taxonomy, and proposing changes.

## Repository Layout

Grao is organized as an `npm` workspaces monorepo:

- `apps/web` — Next.js App Router frontend
- `apps/api` — Fastify REST & WebSocket backend
- `packages/db` — PostgreSQL + PostGIS migrations and seed data
- `packages/shared` — Shared domain types, validation schemas, and constants
- `packages/ui` — Shared UI components
- `docs` — Architecture and domain design documents

Keep shared domain contracts in `packages/shared` so `apps/web` and `apps/api` stay in sync.

## Local Infrastructure

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Start PostgreSQL (PostGIS) and Redis:
   ```bash
   docker compose up -d
   ```

## Branching & Commits

- Create a descriptive branch off `main` (for example: `feat/proximity-search`, `docs/agriculture-taxonomy`, `fix/websocket-reconnect`).
- Prefer clear, scoped commit messages following [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`).

## Extending the Work Taxonomy

When adding new industries, roles, or field specializations:

1. Check [docs/DOMAIN_TAXONOMY.md](docs/DOMAIN_TAXONOMY.md) to ensure the new category fits the Sector -> Sub-domain -> Role hierarchy.
2. Define adjacency links to related fields so proximity search can gracefully match nearby practitioners when an exact match is unavailable.
3. Update corresponding constants in `packages/shared/src/constants` and seed scripts in `packages/db/seeds` once database seeding is implemented.

## Pull Request Checklist

- Changes stay scoped to a single feature, fix, or documentation update.
- Documentation (`README.md`, `docs/`) is updated if directories, endpoints, or domain concepts change.
- No secrets or local `.env` files are committed.
