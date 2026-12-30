# Grao

**Grao** is a social networking and practitioner-discovery platform that categorizes people by **where they work** and **what they do**—so anyone inquiring about a specific line of work can quickly find the closest real practitioner on the ground and talk with them directly.

---

## Why Grao?

Getting honest, practical answers about real-world problems in the field is hard. Researchers, product builders, policymakers, and curious problem-solvers often have to travel across regions just to run surveys or interview workers on-site. At the same time, people doing similar work in different places frequently struggle with the same day-to-day issues in isolation.

**Grao** exists to solve both problems:

- **Find people on the ground with specific, real-world problems:** Whether the work is in **agriculture, farming, energy, office operations, logistics, manufacturing, or healthcare**, Grao organizes practitioners by their actual field, role, workplace environment, and geographic region.
- **Direct, real user feedback without traveling to survey:** Whenever someone inquires about a line of work, Grao matches them with the closest relevant practitioners who can answer suitable questions from firsthand experience—acting as authentic user feedback without needing to travel to those regions to conduct in-person surveys.
- **Peer-to-peer communication & shared problem solving:** Practitioners can also discover and talk directly with one another, compare notes, and collaborate to solve similar operational challenges across the same or related fields.

---

## Core Capabilities

| Capability | Description |
| --- | --- |
| **Work & Location Categorization** | Structured practitioner profiles capturing industry sector, specialty, day-to-day role, workplace context, and geographic region. |
| **Proximity & Relevance Search** | Find the closest person to a searched line of work by combining **domain/work similarity** (exact or adjacent field) with **geographic proximity** (PostGIS spatial matching). |
| **Remote Field Inquiries** | Post structured questions targeted at a specific sector and region so ground-level workers can share real user feedback asynchronously or jump into live discussion. |
| **Direct & Peer Messaging** | Real-time 1:1 conversations and topic-focused peer groups so practitioners and inquirers can communicate directly. |
| **Cross-Field Communities** | Dedicated spaces where people facing similar problems in related lines of work (e.g., rural solar maintenance and irrigation pump operations) can help each other. |

---

## Example Use Cases

- **Agriculture & Farming:** An agritech team designing a soil-moisture or post-harvest storage tool searches for smallholder maize farmers in a specific climate belt and gathers real operational feedback directly instead of funding a multi-week field survey trip.
- **Energy & Field Operations:** A regional microgrid technician connects with battery-maintenance peers in neighboring districts to troubleshoot inverter faults under similar grid and weather conditions.
- **Office & Operations:** An operations lead researching invoice or compliance bottlenecks finds administrative coordinators in comparable organizations to ask targeted workflow questions and validate ideas.
- **Cross-Field Problem Solving:** Cold-chain logistics drivers and dairy cooperative managers in the same region collaborate on recurring power-outage and spoilage challenges.

---

## Tech Stack & Architecture

Grao is structured as a **TypeScript full-stack monorepo**:

- **Web App (`apps/web`):** Next.js (App Router), React, TypeScript
- **API & Real-Time Gateway (`apps/api`):** Node.js, Fastify (REST API + WebSockets)
- **Database (`packages/db`):** PostgreSQL 16 + PostGIS (relational data, full-text search, and spatial proximity queries)
- **Cache & Messaging Backbone:** Redis 7 (WebSocket Pub/Sub fan-out, online presence, search caching)
- **Shared Contracts (`packages/shared`, `packages/ui`):** Shared domain types, validation schemas, taxonomy constants, and UI primitives

```mermaid
flowchart LR
    User["User / Researcher / Practitioner"] --> Web["apps/web (Next.js App Router)"]
    Web -->|REST API| API["apps/api (Fastify)"]
    Web <-->|WebSockets| API
    API --> PG[("PostgreSQL + PostGIS\nProfiles · Taxonomy · Inquiries · Geo-Search")]
    API <--> Redis[("Redis\nChat Pub/Sub · Presence · Cache")]
    Web -.-> Shared["packages/shared\nTypes · Schemas · Constants"]
    API -.-> Shared
    API -.-> DB["packages/db\nMigrations · Seeds"]
```

For deeper design details, see:
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — System boundaries, matching flow, and real-time messaging architecture.
- [docs/DOMAIN_TAXONOMY.md](docs/DOMAIN_TAXONOMY.md) — How Grao categorizes where people work, what they do, and how proximity matching works.

---

## Project Structure

```text
grao/
├── README.md                          # Project overview, mission, and setup guide
├── CONTRIBUTING.md                    # Development workflow and contribution guidelines
├── .gitignore                         # Git ignore rules
├── .env.example                       # Environment variable template
├── docker-compose.yml                 # Local PostgreSQL (PostGIS) and Redis services
├── package.json                       # Root npm workspace scripts and metadata
├── tsconfig.base.json                 # Shared TypeScript compiler configuration
│
├── apps/
│   ├── web/                           # Next.js (App Router) frontend
│   │   ├── README.md
│   │   └── src/
│   │       ├── app/
│   │       │   ├── (auth)/            # Sign-in and practitioner onboarding
│   │       │   ├── discover/          # Search & proximity matching for practitioners
│   │       │   ├── fields/            # Browsable work sectors & specializations
│   │       │   ├── inquiries/         # Remote field feedback & Q&A threads
│   │       │   ├── messages/          # Real-time 1:1 and peer-group messaging
│   │       │   └── profile/           # Practitioner profiles (role, workplace, region)
│   │       ├── components/            # Shared frontend UI components
│   │       ├── features/              # Feature-scoped hooks and client logic
│   │       └── lib/                   # API/WebSocket clients and utilities
│   │
│   └── api/                           # Node.js + Fastify REST & WebSocket backend
│       ├── README.md
│       └── src/
│           ├── config/                # Env validation, logger, DB & Redis clients
│           ├── modules/
│           │   ├── auth/              # Authentication & sessions
│           │   ├── profiles/          # Practitioner profiles & ground context
│           │   ├── taxonomy/          # Work sectors, roles & related-field graph
│           │   ├── search/            # Work-relevance + PostGIS proximity matching
│           │   ├── inquiries/         # Field inquiries & real user feedback threads
│           │   ├── messaging/         # WebSocket chat & Redis Pub/Sub
│           │   └── communities/       # Cross-field problem-solving groups
│           ├── plugins/               # Fastify plugins (WebSockets, CORS, rate-limit)
│           └── shared/                # Shared errors, pagination & helpers
│
├── packages/
│   ├── db/                            # PostgreSQL + PostGIS migrations & seeds
│   │   ├── README.md
│   │   ├── migrations/
│   │   └── seeds/
│   ├── shared/                        # Shared TypeScript types, schemas & constants
│   │   └── src/
│   │       ├── types/
│   │       ├── schemas/
│   │       └── constants/
│   └── ui/                            # Shared design-system UI primitives
│       └── src/
│
├── docs/
│   ├── ARCHITECTURE.md                # System design and data flow
│   └── DOMAIN_TAXONOMY.md             # Work categorization and proximity model
│
└── scripts/                           # Local dev and maintenance helper scripts
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20`
- **npm** `>= 9`
- **Docker** & **Docker Compose** (for local PostgreSQL/PostGIS and Redis)

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy the example environment file and update values as needed:

```bash
cp .env.example .env
```

### 3. Start Local Backing Services & Run Migrations

Start PostgreSQL (with PostGIS enabled) and Redis, then apply the schema and taxonomy seeds:

```bash
npm run infra:up
npm run db:migrate
npm run db:seed
```

### 4. Run the Apps

```bash
npm run dev:api   # Fastify API on http://localhost:4000
npm run dev:web   # Next.js web app on http://localhost:3000
```

To check service status or stop containers:

```bash
docker compose ps
npm run infra:down
```

---

## Roadmap

- [x] **Phase 0 — Project Scaffold & Domain Design:** Monorepo layout, local PostGIS/Redis setup, architecture and work-taxonomy documentation.
- [x] **Phase 1 — Foundation, Core Schemas & App Shells:** PostgreSQL/PostGIS migrations, starter sector taxonomy seeds (agriculture, farming, energy, office, etc.), shared TypeScript/Zod contracts, and Fastify + Next.js application shells.
- [ ] **Phase 2 — Closest-Practitioner Discovery:** Combined domain-relevance and geographic proximity search engine (`apps/api/src/modules/search`).
- [ ] **Phase 3 — Remote Inquiries & Real-Time Messaging:** Targeted field feedback inquiries, WebSocket 1:1 messaging, and peer problem-solving communities.
- [ ] **Phase 4 — Trust, Verification & Field Insights:** Optional workplace/region verification signals, response quality indicators, and low-bandwidth/mobile optimizations for field workers.

---

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.
