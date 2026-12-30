import type {
  InquiryStatus,
  LocationGranularity,
  WorkplaceEnvironment,
} from "../constants/taxonomy.js";

export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface WorkSector {
  id: string;
  slug: string;
  name: string;
  description: string;
}

export interface WorkField {
  id: string;
  sectorId: string;
  sectorSlug: string;
  slug: string;
  name: string;
  description: string;
  sampleRoles: string[];
  sampleProblems: string[];
}

export interface PractitionerProfile {
  id: string;
  userId: string;
  displayName: string;
  roleTitle: string;
  bio: string;
  sectorSlug: string;
  primaryFieldSlug: string;
  workplaceEnvironment: WorkplaceEnvironment;
  problemTags: string[];
  countryCode: string;
  regionName: string;
  localityName?: string;
  locationGranularity: LocationGranularity;
  location?: GeoPoint;
  openToInquiries: boolean;
  maxWeeklyInquiries: number;
  createdAt: string;
  updatedAt: string;
}

export interface PractitionerMatch {
  profile: PractitionerProfile;
  matchScore: number;
  domainSimilarity: number;
  distanceKm?: number;
  matchReason: string;
}

export interface FieldInquiry {
  id: string;
  authorUserId: string;
  title: string;
  questionBody: string;
  sectorSlug: string;
  fieldSlug?: string;
  targetRegion?: string;
  targetLocation?: GeoPoint;
  radiusKm?: number;
  status: InquiryStatus;
  createdAt: string;
  updatedAt: string;
}

export interface InquiryResponse {
  id: string;
  inquiryId: string;
  responderProfileId: string;
  body: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderUserId: string;
  body: string;
  createdAt: string;
}
