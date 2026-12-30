-- Grao Starter Work Taxonomy Seed
-- Populates core sectors, field sub-domains, and cross-field adjacency weights.
-- Safe to run multiple times (idempotent upserts).

INSERT INTO work_sectors (slug, name, description)
VALUES
  (
    'agriculture-farming',
    'Agriculture & Farming',
    'Crop cultivation, livestock, dairy, irrigation, greenhouses, and post-harvest operations.'
  ),
  (
    'energy-utilities',
    'Energy & Utilities',
    'Off-grid solar, microgrids, power distribution, biogas, and community water utilities.'
  ),
  (
    'office-operations',
    'Office & Operations',
    'Administration, finance, HR, procurement, IT support, and day-to-day business workflows.'
  ),
  (
    'logistics-transport',
    'Logistics & Transport',
    'Cold-chain delivery, warehousing, fleet operations, and regional freight movement.'
  ),
  (
    'manufacturing-trades',
    'Manufacturing & Trades',
    'Food processing, light manufacturing, construction, and industrial equipment maintenance.'
  ),
  (
    'healthcare-community',
    'Healthcare & Community Services',
    'Rural clinics, pharmacy supply chains, community health, and local education operations.'
  )
ON CONFLICT (slug) DO UPDATE
SET
  name = EXCLUDED.name,
  description = EXCLUDED.description;

WITH field_rows(sector_slug, slug, name, description, sample_roles, sample_problems) AS (
  VALUES
    (
      'agriculture-farming', 'crop-farming', 'Crop Farming',
      'Smallholder and commercial open-field crop cultivation.',
      ARRAY['Smallholder Farmer', 'Farm Manager', 'Field Agronomist'],
      ARRAY['pest outbreaks', 'soil health', 'rainfall timing', 'seed quality']
    ),
    (
      'agriculture-farming', 'livestock-dairy', 'Livestock & Dairy',
      'Dairy herds, poultry, pastoralism, and animal feed management.',
      ARRAY['Dairy Farmer', 'Cooperative Officer', 'Livestock Technician'],
      ARRAY['milk spoilage', 'feed costs', 'veterinary access', 'cold storage']
    ),
    (
      'agriculture-farming', 'irrigation-water', 'Irrigation & Farm Water',
      'Drip systems, solar water pumping, boreholes, and water scheduling.',
      ARRAY['Irrigation Technician', 'Water Association Operator', 'Farm Engineer'],
      ARRAY['pump downtime', 'water pressure loss', 'filter clogging', 'energy costs']
    ),
    (
      'agriculture-farming', 'post-harvest-storage', 'Post-Harvest & Storage',
      'Grain drying, cold rooms, grading, and farm-gate aggregation.',
      ARRAY['Warehouse Manager', 'Aggregation Lead', 'Quality Grader'],
      ARRAY['moisture damage', 'cold-room power outages', 'storage pests', 'price volatility']
    ),
    (
      'energy-utilities', 'solar-microgrids', 'Solar & Microgrids',
      'Off-grid solar installations, community mini-grids, and battery storage.',
      ARRAY['Solar Installer', 'Microgrid Operator', 'Battery Technician'],
      ARRAY['inverter faults', 'battery degradation', 'pay-as-you-go metering', 'spare parts']
    ),
    (
      'energy-utilities', 'grid-maintenance', 'Grid & Electrical Maintenance',
      'Distribution lines, transformers, substations, and outage recovery.',
      ARRAY['Field Electrical Technician', 'Substation Operator', 'Line Supervisor'],
      ARRAY['load shedding', 'fault isolation', 'weather damage', 'safety compliance']
    ),
    (
      'energy-utilities', 'biogas-clean-cooking', 'Biogas & Biomass Energy',
      'Agricultural waste digesters, briquettes, and thermal energy systems.',
      ARRAY['Biogas Technician', 'Clean Energy Coordinator', 'Digester Builder'],
      ARRAY['feedstock consistency', 'gas pressure drops', 'maintenance training']
    ),
    (
      'energy-utilities', 'water-utilities', 'Water Utilities',
      'Municipal and rural piped water networks, treatment, and metering.',
      ARRAY['Water Utility Technician', 'Pump Operator', 'Billing Officer'],
      ARRAY['pipe leaks', 'non-revenue water', 'chlorination consistency']
    ),
    (
      'office-operations', 'office-administration', 'Office Administration',
      'Daily office coordination, facilities, scheduling, and internal workflows.',
      ARRAY['Office Manager', 'Operations Coordinator', 'Executive Assistant'],
      ARRAY['approval bottlenecks', 'vendor coordination', 'document tracking']
    ),
    (
      'office-operations', 'finance-bookkeeping', 'Finance & Bookkeeping',
      'Accounts payable/receivable, payroll, reconciliations, and tax filings.',
      ARRAY['Accounts Clerk', 'Bookkeeper', 'Finance Officer'],
      ARRAY['invoice reconciliation', 'cash-flow reporting', 'receipt collection']
    ),
    (
      'office-operations', 'procurement-vendors', 'Procurement & Vendor Ops',
      'Sourcing, purchase orders, supplier onboarding, and inventory planning.',
      ARRAY['Procurement Officer', 'Supply Chain Coordinator', 'Buyer'],
      ARRAY['supplier delays', 'quote comparisons', 'stock visibility']
    ),
    (
      'office-operations', 'hr-people-ops', 'HR & People Operations',
      'Hiring, onboarding, shift scheduling, leave management, and compliance.',
      ARRAY['HR Generalist', 'People Operations Lead', 'Shift Coordinator'],
      ARRAY['shift handoffs', 'onboarding checklists', 'field staff attendance']
    ),
    (
      'logistics-transport', 'cold-chain-delivery', 'Cold-Chain Delivery',
      'Temperature-controlled transport for produce, dairy, and medical supplies.',
      ARRAY['Cold-Chain Driver', 'Fleet Dispatcher', 'Refrigeration Technician'],
      ARRAY['temperature excursions', 'route delays', 'cooling unit maintenance']
    ),
    (
      'logistics-transport', 'fleet-warehousing', 'Fleet & Warehousing',
      'Dispatching, vehicle maintenance, inventory handling, and last-mile freight.',
      ARRAY['Warehouse Supervisor', 'Fleet Mechanic', 'Dispatch Coordinator'],
      ARRAY['fuel tracking', 'inventory discrepancies', 'vehicle downtime']
    ),
    (
      'manufacturing-trades', 'food-processing', 'Food & Agro Processing',
      'Milling, dairy pasteurization, drying, packaging, and food safety.',
      ARRAY['Production Supervisor', 'Quality Assurance Officer', 'Mill Operator'],
      ARRAY['machine downtime', 'batch traceability', 'power fluctuations']
    ),
    (
      'manufacturing-trades', 'equipment-repair-trades', 'Equipment Repair & Trades',
      'Mechanical repair, welding, fabrication, and field service maintenance.',
      ARRAY['Maintenance Technician', 'Machinery Mechanic', 'Site Foreman'],
      ARRAY['diagnostic tools', 'replacement part sourcing', 'preventive schedules']
    ),
    (
      'healthcare-community', 'rural-clinic-ops', 'Rural Clinic Operations',
      'Outpatient intake, patient records, diagnostic lab workflow, and staffing.',
      ARRAY['Clinic Administrator', 'Community Health Worker', 'Lab Technician'],
      ARRAY['patient follow-ups', 'power reliability', 'record digitization']
    ),
    (
      'healthcare-community', 'pharmacy-medical-supply', 'Pharmacy & Medical Supply',
      'Medicine stock management, vaccine cold chain, and clinic replenishment.',
      ARRAY['Pharmacy Technician', 'Medical Supply Officer', 'Cold-Chain Monitor'],
      ARRAY['stockouts', 'expiry tracking', 'vaccine fridge monitoring']
    )
)
INSERT INTO work_fields (sector_id, slug, name, description, sample_roles, sample_problems)
SELECT s.id, f.slug, f.name, f.description, f.sample_roles, f.sample_problems
FROM field_rows f
JOIN work_sectors s ON s.slug = f.sector_slug
ON CONFLICT (slug) DO UPDATE
SET
  sector_id = EXCLUDED.sector_id,
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  sample_roles = EXCLUDED.sample_roles,
  sample_problems = EXCLUDED.sample_problems;

WITH adjacency_rows(source_slug, target_slug, weight, reason) AS (
  VALUES
    ('irrigation-water', 'solar-microgrids', 0.85, 'Solar-powered irrigation pumps share inverter, battery, and field maintenance challenges.'),
    ('irrigation-water', 'water-utilities', 0.80, 'Shared pumping, piping, pressure regulation, and water metering issues.'),
    ('post-harvest-storage', 'cold-chain-delivery', 0.90, 'Both manage temperature stability, spoilage prevention, and transit handoffs.'),
    ('post-harvest-storage', 'solar-microgrids', 0.75, 'Off-grid cold storage depends heavily on reliable solar and battery sizing.'),
    ('livestock-dairy', 'cold-chain-delivery', 0.85, 'Dairy cooperatives rely on unbroken cooling from farm gate to processor.'),
    ('livestock-dairy', 'biogas-clean-cooking', 0.80, 'Livestock waste is a primary feedstock for on-farm biogas digesters.'),
    ('crop-farming', 'irrigation-water', 0.85, 'Crop yields depend directly on irrigation scheduling and water access.'),
    ('crop-farming', 'post-harvest-storage', 0.80, 'Harvest timing directly impacts drying, grading, and storage losses.'),
    ('food-processing', 'post-harvest-storage', 0.85, 'Raw agricultural inputs transition directly from storage into milling and processing.'),
    ('office-administration', 'finance-bookkeeping', 0.85, 'Shared vendor invoicing, expense approvals, and record-keeping workflows.'),
    ('office-administration', 'hr-people-ops', 0.80, 'Overlapping staff scheduling, onboarding, and internal operations.'),
    ('procurement-vendors', 'fleet-warehousing', 0.85, 'Purchasing directly drives warehouse receiving, stock tracking, and delivery schedules.'),
    ('solar-microgrids', 'grid-maintenance', 0.85, 'Shared electrical protection, distribution wiring, and field troubleshooting.'),
    ('equipment-repair-trades', 'food-processing', 0.75, 'Processing plants depend on local mechanics to minimize line downtime.'),
    ('rural-clinic-ops', 'pharmacy-medical-supply', 0.90, 'Clinic workflows and medicine availability are tightly coupled.'),
    ('pharmacy-medical-supply', 'cold-chain-delivery', 0.80, 'Vaccines and biologics require continuous cold-chain monitoring.')
)
INSERT INTO work_field_adjacencies (source_field_id, target_field_id, weight, reason)
SELECT src.id, tgt.id, a.weight, a.reason
FROM adjacency_rows a
JOIN work_fields src ON src.slug = a.source_slug
JOIN work_fields tgt ON tgt.slug = a.target_slug
ON CONFLICT (source_field_id, target_field_id) DO UPDATE
SET
  weight = EXCLUDED.weight,
  reason = EXCLUDED.reason;
