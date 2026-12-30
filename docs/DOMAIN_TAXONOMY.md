# Grao Domain Taxonomy & Proximity Model

Grao categorizes people by **where they work** and **what they do** so anyone searching for a line of work can find the closest real practitioner on the ground—for authentic user feedback or peer-to-peer problem solving.

---

## Multi-Axis Practitioner Categorization

Every practitioner profile is classified across four complementary dimensions:

1. **Sector (Top-Level Industry):** Broad domain of work (e.g., Agriculture & Farming, Energy & Utilities, Office & Operations).
2. **Sub-Domain / Specialization:** Specific area within the sector (e.g., Dairy Farming, Smallholder Crop Production, Off-Grid Solar, Facility Administration).
3. **Role & Day-to-Day Context:** What the person actually handles on the ground (e.g., Irrigation Technician, Agronomist, Microgrid Operator, Operations Coordinator) plus tools, equipment, and recurring problem tags.
4. **Where They Work (Location & Environment):**
   - **Geographic Region:** Country, state/province, district/locality, and an approximate geographic point (stored with PostGIS at privacy-safe granularity).
   - **Workplace Environment:** Field/outdoor, rural site, plant/factory, remote/mobile, or office/hybrid.

---

## Starter Sector Taxonomy

The initial taxonomy focuses on core sectors with strong ground-level feedback and peer-collaboration value, and is designed to expand organically:

| Sector | Example Sub-Domains | Example Ground-Level Roles & Problems |
| --- | --- | --- |
| **Agriculture & Farming** | Crop farming, livestock & dairy, irrigation, greenhouses, post-harvest storage, agribusiness supply | Smallholder farmer, farm manager, irrigation technician, cooperative officer — pest cycles, water access, soil health, cold-chain spoilage, market pricing |
| **Energy & Utilities** | Solar & microgrids, grid maintenance, biogas/biomass, fuel distribution, water utilities | Field electrical technician, solar installer, substation operator, energy auditor — inverter failures, load shedding, spare-parts logistics, metering |
| **Office & Operations** | Administration, finance & bookkeeping, HR, customer support, procurement, legal/compliance | Office manager, operations coordinator, accounts clerk, IT support — approval bottlenecks, legacy software friction, vendor coordination, compliance reporting |
| **Logistics & Transport** | Cold-chain delivery, fleet operations, warehousing, last-mile freight | Dispatch coordinator, warehouse supervisor, fleet mechanic — route delays, fuel tracking, inventory loss |
| **Manufacturing & Trades** | Food processing, light manufacturing, construction, equipment repair | Line supervisor, maintenance technician, site foreman — machine downtime, quality control, raw-material sourcing |
| **Healthcare & Community Services** | Rural clinics, pharmacy supply, community health, education operations | Clinic administrator, community health worker, lab technician — stockouts, cold-storage monitoring, patient intake workflows |

---

## Defining "Closest Person to a Line of Work"

When someone searches for a line of work (for example, *"solar-powered cold storage for dairy farms in Nakuru"*), Grao computes closeness along **two axes**:

### 1. Work-Domain Closeness (Semantic & Taxonomic)
- **Exact match:** Same sector + same sub-domain + matching role/problem tags.
- **Sibling match:** Same sector + adjacent sub-domain (e.g., *dairy farming* <-> *livestock feed management*).
- **Cross-field adjacency:** Related operational problem across different sectors (e.g., *agricultural cold storage* <-> *off-grid solar maintenance* or *cold-chain logistics*).

Maintaining explicit adjacency weights between related sub-domains ensures that even if an exact specialist is unavailable, the searcher is connected to the nearest relevant practitioner who understands the operational reality.

### 2. Geographic & Contextual Proximity
- **Spatial distance:** Computed via PostGIS (`ST_Distance`) relative to the target region specified in the search or inquiry.
- **Environmental match:** Prioritizes practitioners working in a comparable setting (e.g., rural off-grid site vs. urban corporate office), since constraints often depend heavily on the physical workplace environment.

### Combined Ranking Concept

```text
Match Score = (w_domain * DomainRelevance)
            + (w_geo    * GeographicProximity)
            + (w_text   * ProblemKeywordRelevance)
            + (w_avail  * FeedbackAvailabilityBoost)
```

- When an inquirer asks about a **region-specific field problem** (e.g., farming practices or local grid conditions), geographic proximity carries higher weight—replacing the need to travel there for a survey.
- When a practitioner seeks **peer problem solving** for a general technical or office workflow issue, domain and problem-tag relevance carry higher weight so they can learn from peers anywhere.
