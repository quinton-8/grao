export const WORKPLACE_ENVIRONMENTS = [
  "field_outdoor",
  "rural_site",
  "plant_factory",
  "office_hybrid",
  "remote_mobile",
] as const;

export type WorkplaceEnvironment = (typeof WORKPLACE_ENVIRONMENTS)[number];

export const LOCATION_GRANULARITIES = [
  "country",
  "region",
  "district",
  "locality",
] as const;

export type LocationGranularity = (typeof LOCATION_GRANULARITIES)[number];

export const INQUIRY_STATUSES = [
  "open",
  "answered",
  "resolved",
  "closed",
] as const;

export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

export interface StarterFieldDefinition {
  slug: string;
  sectorSlug: string;
  name: string;
  description: string;
  sampleRoles: string[];
  sampleProblems: string[];
}

export interface StarterSectorDefinition {
  slug: string;
  name: string;
  description: string;
}

export interface StarterFieldAdjacency {
  sourceFieldSlug: string;
  targetFieldSlug: string;
  weight: number;
  reason: string;
}

export const STARTER_SECTORS: StarterSectorDefinition[] = [
  {
    slug: "agriculture-farming",
    name: "Agriculture & Farming",
    description:
      "Crop cultivation, livestock, dairy, irrigation, greenhouses, and post-harvest operations.",
  },
  {
    slug: "energy-utilities",
    name: "Energy & Utilities",
    description:
      "Off-grid solar, microgrids, power distribution, biogas, and community water utilities.",
  },
  {
    slug: "office-operations",
    name: "Office & Operations",
    description:
      "Administration, finance, HR, procurement, IT support, and day-to-day business workflows.",
  },
  {
    slug: "logistics-transport",
    name: "Logistics & Transport",
    description:
      "Cold-chain delivery, warehousing, fleet operations, and regional freight movement.",
  },
  {
    slug: "manufacturing-trades",
    name: "Manufacturing & Trades",
    description:
      "Food processing, light manufacturing, construction, and industrial equipment maintenance.",
  },
  {
    slug: "healthcare-community",
    name: "Healthcare & Community Services",
    description:
      "Rural clinics, pharmacy supply chains, community health, and local education operations.",
  },
];

export const STARTER_WORK_FIELDS: StarterFieldDefinition[] = [
  // Agriculture & Farming
  {
    slug: "crop-farming",
    sectorSlug: "agriculture-farming",
    name: "Crop Farming",
    description: "Smallholder and commercial open-field crop cultivation.",
    sampleRoles: ["Smallholder Farmer", "Farm Manager", "Field Agronomist"],
    sampleProblems: ["pest outbreaks", "soil health", "rainfall timing", "seed quality"],
  },
  {
    slug: "livestock-dairy",
    sectorSlug: "agriculture-farming",
    name: "Livestock & Dairy",
    description: "Dairy herds, poultry, pastoralism, and animal feed management.",
    sampleRoles: ["Dairy Farmer", "Cooperative Officer", "Livestock Technician"],
    sampleProblems: ["milk spoilage", "feed costs", "veterinary access", "cold storage"],
  },
  {
    slug: "irrigation-water",
    sectorSlug: "agriculture-farming",
    name: "Irrigation & Farm Water",
    description: "Drip systems, solar water pumping, boreholes, and water scheduling.",
    sampleRoles: ["Irrigation Technician", "Water Association Operator", "Farm Engineer"],
    sampleProblems: ["pump downtime", "water pressure loss", "filter clogging", "energy costs"],
  },
  {
    slug: "post-harvest-storage",
    sectorSlug: "agriculture-farming",
    name: "Post-Harvest & Storage",
    description: "Grain drying, cold rooms, grading, and farm-gate aggregation.",
    sampleRoles: ["Warehouse Manager", "Aggregation Lead", "Quality Grader"],
    sampleProblems: ["moisture damage", "cold-room power outages", "storage pests", "price volatility"],
  },

  // Energy & Utilities
  {
    slug: "solar-microgrids",
    sectorSlug: "energy-utilities",
    name: "Solar & Microgrids",
    description: "Off-grid solar installations, community mini-grids, and battery storage.",
    sampleRoles: ["Solar Installer", "Microgrid Operator", "Battery Technician"],
    sampleProblems: ["inverter faults", "battery degradation", "pay-as-you-go metering", "spare parts"],
  },
  {
    slug: "grid-maintenance",
    sectorSlug: "energy-utilities",
    name: "Grid & Electrical Maintenance",
    description: "Distribution lines, transformers, substations, and outage recovery.",
    sampleRoles: ["Field Electrical Technician", "Substation Operator", "Line Supervisor"],
    sampleProblems: ["load shedding", "fault isolation", "weather damage", "safety compliance"],
  },
  {
    slug: "biogas-clean-cooking",
    sectorSlug: "energy-utilities",
    name: "Biogas & Biomass Energy",
    description: "Agricultural waste digesters, briquettes, and thermal energy systems.",
    sampleRoles: ["Biogas Technician", "Clean Energy Coordinator", "Digester Builder"],
    sampleProblems: ["feedstock consistency", "gas pressure drops", "maintenance training"],
  },
  {
    slug: "water-utilities",
    sectorSlug: "energy-utilities",
    name: "Water Utilities",
    description: "Municipal and rural piped water networks, treatment, and metering.",
    sampleRoles: ["Water Utility Technician", "Pump Operator", "Billing Officer"],
    sampleProblems: ["pipe leaks", "non-revenue water", "chlorination consistency"],
  },

  // Office & Operations
  {
    slug: "office-administration",
    sectorSlug: "office-operations",
    name: "Office Administration",
    description: "Daily office coordination, facilities, scheduling, and internal workflows.",
    sampleRoles: ["Office Manager", "Operations Coordinator", "Executive Assistant"],
    sampleProblems: ["approval bottlenecks", "vendor coordination", "document tracking"],
  },
  {
    slug: "finance-bookkeeping",
    sectorSlug: "office-operations",
    name: "Finance & Bookkeeping",
    description: "Accounts payable/receivable, payroll, reconciliations, and tax filings.",
    sampleRoles: ["Accounts Clerk", "Bookkeeper", "Finance Officer"],
    sampleProblems: ["invoice reconciliation", "cash-flow reporting", "receipt collection"],
  },
  {
    slug: "procurement-vendors",
    sectorSlug: "office-operations",
    name: "Procurement & Vendor Ops",
    description: "Sourcing, purchase orders, supplier onboarding, and inventory planning.",
    sampleRoles: ["Procurement Officer", "Supply Chain Coordinator", "Buyer"],
    sampleProblems: ["supplier delays", "quote comparisons", "stock visibility"],
  },
  {
    slug: "hr-people-ops",
    sectorSlug: "office-operations",
    name: "HR & People Operations",
    description: "Hiring, onboarding, shift scheduling, leave management, and compliance.",
    sampleRoles: ["HR Generalist", "People Operations Lead", "Shift Coordinator"],
    sampleProblems: ["shift handoffs", "onboarding checklists", "field staff attendance"],
  },

  // Logistics & Transport
  {
    slug: "cold-chain-delivery",
    sectorSlug: "logistics-transport",
    name: "Cold-Chain Delivery",
    description: "Temperature-controlled transport for produce, dairy, and medical supplies.",
    sampleRoles: ["Cold-Chain Driver", "Fleet Dispatcher", "Refrigeration Technician"],
    sampleProblems: ["temperature excursions", "route delays", "cooling unit maintenance"],
  },
  {
    slug: "fleet-warehousing",
    sectorSlug: "logistics-transport",
    name: "Fleet & Warehousing",
    description: "Dispatching, vehicle maintenance, inventory handling, and last-mile freight.",
    sampleRoles: ["Warehouse Supervisor", "Fleet Mechanic", "Dispatch Coordinator"],
    sampleProblems: ["fuel tracking", "inventory discrepancies", "vehicle downtime"],
  },

  // Manufacturing & Trades
  {
    slug: "food-processing",
    sectorSlug: "manufacturing-trades",
    name: "Food & Agro Processing",
    description: "Milling, dairy pasteurization, drying, packaging, and food safety.",
    sampleRoles: ["Production Supervisor", "Quality Assurance Officer", "Mill Operator"],
    sampleProblems: ["machine downtime", "batch traceability", "power fluctuations"],
  },
  {
    slug: "equipment-repair-trades",
    sectorSlug: "manufacturing-trades",
    name: "Equipment Repair & Trades",
    description: "Mechanical repair, welding, fabrication, and field service maintenance.",
    sampleRoles: ["Maintenance Technician", "Machinery Mechanic", "Site Foreman"],
    sampleProblems: ["diagnostic tools", "replacement part sourcing", "preventive schedules"],
  },

  // Healthcare & Community
  {
    slug: "rural-clinic-ops",
    sectorSlug: "healthcare-community",
    name: "Rural Clinic Operations",
    description: "Outpatient intake, patient records, diagnostic lab workflow, and staffing.",
    sampleRoles: ["Clinic Administrator", "Community Health Worker", "Lab Technician"],
    sampleProblems: ["patient follow-ups", "power reliability", "record digitization"],
  },
  {
    slug: "pharmacy-medical-supply",
    sectorSlug: "healthcare-community",
    name: "Pharmacy & Medical Supply",
    description: "Medicine stock management, vaccine cold chain, and clinic replenishment.",
    sampleRoles: ["Pharmacy Technician", "Medical Supply Officer", "Cold-Chain Monitor"],
    sampleProblems: ["stockouts", "expiry tracking", "vaccine fridge monitoring"],
  },
];

export const STARTER_FIELD_ADJACENCIES: StarterFieldAdjacency[] = [
  {
    sourceFieldSlug: "irrigation-water",
    targetFieldSlug: "solar-microgrids",
    weight: 0.85,
    reason: "Solar-powered irrigation pumps share inverter, battery, and field maintenance challenges.",
  },
  {
    sourceFieldSlug: "irrigation-water",
    targetFieldSlug: "water-utilities",
    weight: 0.8,
    reason: "Shared pumping, piping, pressure regulation, and water metering issues.",
  },
  {
    sourceFieldSlug: "post-harvest-storage",
    targetFieldSlug: "cold-chain-delivery",
    weight: 0.9,
    reason: "Both manage temperature stability, spoilage prevention, and transit handoffs.",
  },
  {
    sourceFieldSlug: "post-harvest-storage",
    targetFieldSlug: "solar-microgrids",
    weight: 0.75,
    reason: "Off-grid cold storage depends heavily on reliable solar and battery sizing.",
  },
  {
    sourceFieldSlug: "livestock-dairy",
    targetFieldSlug: "cold-chain-delivery",
    weight: 0.85,
    reason: "Dairy cooperatives rely on unbroken cooling from farm gate to processor.",
  },
  {
    sourceFieldSlug: "livestock-dairy",
    targetFieldSlug: "biogas-clean-cooking",
    weight: 0.8,
    reason: "Livestock waste is a primary feedstock for on-farm biogas digesters.",
  },
  {
    sourceFieldSlug: "crop-farming",
    targetFieldSlug: "irrigation-water",
    weight: 0.85,
    reason: "Crop yields depend directly on irrigation scheduling and water access.",
  },
  {
    sourceFieldSlug: "crop-farming",
    targetFieldSlug: "post-harvest-storage",
    weight: 0.8,
    reason: "Harvest timing directly impacts drying, grading, and storage losses.",
  },
  {
    sourceFieldSlug: "food-processing",
    targetFieldSlug: "post-harvest-storage",
    weight: 0.85,
    reason: "Raw agricultural inputs transition directly from storage into milling and processing.",
  },
  {
    sourceFieldSlug: "office-administration",
    targetFieldSlug: "finance-bookkeeping",
    weight: 0.85,
    reason: "Shared vendor invoicing, expense approvals, and record-keeping workflows.",
  },
  {
    sourceFieldSlug: "office-administration",
    targetFieldSlug: "hr-people-ops",
    weight: 0.8,
    reason: "Overlapping staff scheduling, onboarding, and internal operations.",
  },
  {
    sourceFieldSlug: "procurement-vendors",
    targetFieldSlug: "fleet-warehousing",
    weight: 0.85,
    reason: "Purchasing directly drives warehouse receiving, stock tracking, and delivery schedules.",
  },
  {
    sourceFieldSlug: "solar-microgrids",
    targetFieldSlug: "grid-maintenance",
    weight: 0.85,
    reason: "Shared electrical protection, distribution wiring, and field troubleshooting.",
  },
  {
    sourceFieldSlug: "equipment-repair-trades",
    targetFieldSlug: "food-processing",
    weight: 0.75,
    reason: "Processing plants depend on local mechanics to minimize line downtime.",
  },
  {
    sourceFieldSlug: "rural-clinic-ops",
    targetFieldSlug: "pharmacy-medical-supply",
    weight: 0.9,
    reason: "Clinic workflows and medicine availability are tightly coupled.",
  },
  {
    sourceFieldSlug: "pharmacy-medical-supply",
    targetFieldSlug: "cold-chain-delivery",
    weight: 0.8,
    reason: "Vaccines and biologics require continuous cold-chain monitoring.",
  },
];
