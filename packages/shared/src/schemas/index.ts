import { z } from "zod";
import {
  INQUIRY_STATUSES,
  LOCATION_GRANULARITIES,
  WORKPLACE_ENVIRONMENTS,
} from "../constants/taxonomy.js";

export const geoPointSchema = z.object({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
});

export const createPractitionerProfileSchema = z.object({
  displayName: z.string().trim().min(2).max(100),
  roleTitle: z.string().trim().min(2).max(120),
  bio: z.string().trim().min(10).max(1000),
  sectorSlug: z.string().trim().min(2).max(80),
  primaryFieldSlug: z.string().trim().min(2).max(80),
  workplaceEnvironment: z.enum(WORKPLACE_ENVIRONMENTS),
  problemTags: z.array(z.string().trim().min(2).max(50)).max(15).default([]),
  countryCode: z.string().trim().length(2).toUpperCase(),
  regionName: z.string().trim().min(2).max(120),
  localityName: z.string().trim().min(2).max(120).optional(),
  locationGranularity: z.enum(LOCATION_GRANULARITIES).default("region"),
  location: geoPointSchema.optional(),
  openToInquiries: z.boolean().default(true),
  maxWeeklyInquiries: z.number().int().min(0).max(100).default(10),
});

export const searchPractitionersQuerySchema = z.object({
  q: z.string().trim().min(1).max(200).optional(),
  sector: z.string().trim().min(2).max(80).optional(),
  field: z.string().trim().min(2).max(80).optional(),
  region: z.string().trim().min(2).max(120).optional(),
  environment: z.enum(WORKPLACE_ENVIRONMENTS).optional(),
  lat: z.coerce.number().min(-90).max(90).optional(),
  lng: z.coerce.number().min(-180).max(180).optional(),
  radiusKm: z.coerce.number().positive().max(2000).default(150),
  includeRelatedFields: z.coerce.boolean().default(true),
  openToInquiriesOnly: z.coerce.boolean().default(false),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});

export const createFieldInquirySchema = z.object({
  title: z.string().trim().min(8).max(180),
  questionBody: z.string().trim().min(20).max(4000),
  sectorSlug: z.string().trim().min(2).max(80),
  fieldSlug: z.string().trim().min(2).max(80).optional(),
  targetRegion: z.string().trim().min(2).max(120).optional(),
  targetLocation: geoPointSchema.optional(),
  radiusKm: z.number().positive().max(2000).optional(),
  status: z.enum(INQUIRY_STATUSES).default("open"),
});

export type CreatePractitionerProfileInput = z.infer<
  typeof createPractitionerProfileSchema
>;
export type SearchPractitionersQueryInput = z.infer<
  typeof searchPractitionersQuerySchema
>;
export type CreateFieldInquiryInput = z.infer<typeof createFieldInquirySchema>;
