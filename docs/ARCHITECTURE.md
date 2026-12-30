# Grao System Architecture

This document outlines the technical architecture of **Grao**, explaining how the web client, Fastify backend, PostgreSQL/PostGIS datastore, and Redis messaging backbone work together to connect inquirers and practitioners on the ground.

---

## High-Level Components

```mermaid
flowchart TB
    subgraph Client["apps/web (Next.js App Router)"]
        Discover["Discover & Proximity Search"]
        Fields["Work Fields Directory"]
        Inquiries["Remote Field Inquiries"]
        Messages["Real-Time Messaging"]
        Profile["Practitioner Profiles"]
    end

    subgraph Backend["apps/api (Fastify)"]
        Auth["auth module"]
        ProfilesMod["profiles module"]
        TaxonomyMod["taxonomy module"]
        SearchMod["search module"]
        InquiriesMod["inquiries module"]
        MessagingMod["messaging module (WebSockets)"]
        CommunitiesMod["communities module"]
    end

    subgraph Data["Backing Services"]
        PG[("PostgreSQL 16 + PostGIS")]
        Redis[("Redis 7")]
    end

    Client -->|HTTPS REST| Backend
    Messages <-->|WebSocket| MessagingMod
    Backend --> PG
    SearchMod --> Redis
    MessagingMod <--> Redis
```

### 1. Frontend (`apps/web`)
- Built with **Next.js (App Router)** and **TypeScript**.
- Organizes routes around Grao's core journeys:
  - `(auth)` — Sign-in and practitioner onboarding (capturing sector, role, workplace type, and geographic region).
  - `discover` — Search bar and filters to locate the closest person to a searched line of work.
  - `fields` — Browsable directory of sectors (agriculture, farming, energy, office, etc.) and specializations.
  - `inquiries` — Structured remote feedback requests so users can ask real practitioners questions instead of running in-person regional surveys.
  - `messages` — Live 1:1 and group conversations.
  - `profile` — Practitioner profiles displaying work context, location/region, and feedback availability.

### 2. Backend API (`apps/api`)
- Modular **Fastify** monolith designed so domain modules stay cleanly isolated:
  - `auth` — User authentication, sessions, and token guards.
  - `profiles` — CRUD for practitioner profiles, workplace attributes, approximate/region coordinates, and availability for inquiries.
  - `taxonomy` — Manages the sector -> sub-domain -> role hierarchy and the **related-field adjacency graph**.
  - `search` — Ranks practitioners by combining domain relevance, related-field similarity, and geographic proximity.
  - `inquiries` — Handles remote field questions, matching/routing inquiries to suitable practitioners, and collecting responses.
  - `messaging` — Fastify WebSocket server paired with Redis Pub/Sub for real-time 1:1 chats and peer threads.
  - `communities` — Persistent topic spaces where practitioners in similar or adjacent fields solve recurring operational challenges together.

### 3. Persistence & Search (`packages/db`, PostgreSQL + PostGIS)
- **PostgreSQL 16** stores relational domain records (users, practitioner profiles, work taxonomy nodes, inquiries, replies, messages, community memberships).
- **PostGIS** powers spatial indexing (`GIST` index on geography points) to compute regional proximity (`ST_DWithin`, `ST_Distance`) while respecting practitioner privacy (storing region/locality centroids or user-approved granularity rather than exposing exact private addresses).
- **Full-Text Search** (`tsvector` + GIN indexes) supports searching free-text descriptions of day-to-day problems, tools, and field roles.

### 4. Real-Time & Caching (`Redis`)
- **Pub/Sub** fans out WebSocket chat messages and inquiry notifications across API instances.
- **Presence & Rate Limiting** tracks online status and protects practitioners from inquiry spam.
- **Search Caching** caches hot taxonomy trees and frequent sector/region discovery queries.

---

## Key Data Flows

### Closest-Practitioner Discovery Flow

```mermaid
sequenceDiagram
    participant U as Inquirer (Web)
    participant S as Search Module (API)
    participant T as Taxonomy Graph
    participant DB as PostgreSQL + PostGIS

    U->>S: GET /search?q="solar irrigation pump"&region="Rift Valley"
    S->>T: Resolve exact & adjacent work categories
    T-->>S: Primary fields + weighted related fields
    S->>DB: Query practitioners (full-text + taxonomy + ST_Distance)
    DB-->>S: Ranked candidate practitioners
    S-->>U: Closest matching practitioners (domain + location score)
```

### Remote User Feedback (Inquiry) Flow

1. An inquirer submits a question scoped to a **line of work** (e.g., *post-harvest grain drying*, *off-grid inverter maintenance*, or *regional HR payroll workflows*) and an optional **target region**.
2. The `inquiries` module queries `search` to identify the closest ground-level practitioners who are open to answering inquiries.
3. Matched practitioners receive a notification and can reply directly in the inquiry thread or open a 1:1 conversation via `messaging`.
4. Useful answers can optionally be shared into the relevant field `community` so peers facing similar problems benefit as well.

---

## Privacy & Safety Considerations

- **Location Granularity:** Practitioners choose the geographic precision shown publicly (e.g., region, county/district, or town centroid) rather than exact street coordinates.
- **Feedback Opt-In & Throttling:** Practitioners control whether they are open to external inquiries and can cap incoming survey/feedback requests to avoid spam.
- **Contextual Credibility:** Profiles emphasize real day-to-day role details, sector tags, and peer endorsements to help inquirers distinguish authentic ground-level experience.
