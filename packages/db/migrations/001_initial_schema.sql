-- Grao Initial Schema (PostgreSQL 16 + PostGIS)
-- Enables spatial proximity matching, work-field taxonomy graphs,
-- remote field inquiries (real user feedback), messaging, and peer communities.

CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS postgis;

-- ---------------------------------------------------------------------------
-- 1. Users
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------------------
-- 2. Work Taxonomy (Sectors, Sub-Domains/Fields, and Related-Field Adjacencies)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS work_sectors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS work_fields (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sector_id UUID NOT NULL REFERENCES work_sectors(id) ON DELETE CASCADE,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  sample_roles TEXT[] NOT NULL DEFAULT '{}',
  sample_problems TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_work_fields_sector_id ON work_fields(sector_id);

CREATE TABLE IF NOT EXISTS work_field_adjacencies (
  source_field_id UUID NOT NULL REFERENCES work_fields(id) ON DELETE CASCADE,
  target_field_id UUID NOT NULL REFERENCES work_fields(id) ON DELETE CASCADE,
  weight NUMERIC(3, 2) NOT NULL CHECK (weight > 0 AND weight <= 1),
  reason TEXT NOT NULL,
  PRIMARY KEY (source_field_id, target_field_id),
  CHECK (source_field_id <> target_field_id)
);

-- ---------------------------------------------------------------------------
-- 3. Practitioner Profiles (Where They Work + What They Do)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS practitioner_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  role_title TEXT NOT NULL,
  bio TEXT NOT NULL,
  sector_id UUID NOT NULL REFERENCES work_sectors(id),
  primary_field_id UUID NOT NULL REFERENCES work_fields(id),
  workplace_environment TEXT NOT NULL CHECK (
    workplace_environment IN (
      'field_outdoor',
      'rural_site',
      'plant_factory',
      'office_hybrid',
      'remote_mobile'
    )
  ),
  problem_tags TEXT[] NOT NULL DEFAULT '{}',
  country_code CHAR(2) NOT NULL,
  region_name TEXT NOT NULL,
  locality_name TEXT,
  location_granularity TEXT NOT NULL DEFAULT 'region' CHECK (
    location_granularity IN ('country', 'region', 'district', 'locality')
  ),
  location GEOGRAPHY(Point, 4326),
  open_to_inquiries BOOLEAN NOT NULL DEFAULT TRUE,
  max_weekly_inquiries INTEGER NOT NULL DEFAULT 10 CHECK (max_weekly_inquiries >= 0),
  search_vector TSVECTOR,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_practitioners_sector_field
  ON practitioner_profiles(sector_id, primary_field_id);

CREATE INDEX IF NOT EXISTS idx_practitioners_region
  ON practitioner_profiles(country_code, region_name);

CREATE INDEX IF NOT EXISTS idx_practitioners_location_gist
  ON practitioner_profiles USING GIST(location);

CREATE INDEX IF NOT EXISTS idx_practitioners_search_gin
  ON practitioner_profiles USING GIN(search_vector);

CREATE INDEX IF NOT EXISTS idx_practitioners_problem_tags_gin
  ON practitioner_profiles USING GIN(problem_tags);

CREATE OR REPLACE FUNCTION refresh_practitioner_search_vector()
RETURNS TRIGGER AS $$
BEGIN
  NEW.search_vector :=
    setweight(to_tsvector('simple', COALESCE(NEW.role_title, '')), 'A') ||
    setweight(to_tsvector('simple', COALESCE(array_to_string(NEW.problem_tags, ' '), '')), 'A') ||
    setweight(to_tsvector('simple', COALESCE(NEW.bio, '')), 'B') ||
    setweight(to_tsvector('simple', COALESCE(NEW.region_name, '') || ' ' || COALESCE(NEW.locality_name, '')), 'C');
  NEW.updated_at := NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_practitioner_search_vector ON practitioner_profiles;
CREATE TRIGGER trg_practitioner_search_vector
  BEFORE INSERT OR UPDATE ON practitioner_profiles
  FOR EACH ROW
  EXECUTE FUNCTION refresh_practitioner_search_vector();

-- ---------------------------------------------------------------------------
-- 4. Remote Field Inquiries & Real User Feedback Responses
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  question_body TEXT NOT NULL,
  sector_id UUID NOT NULL REFERENCES work_sectors(id),
  field_id UUID REFERENCES work_fields(id),
  target_region TEXT,
  target_location GEOGRAPHY(Point, 4326),
  radius_km NUMERIC(8, 2) CHECK (radius_km IS NULL OR radius_km > 0),
  status TEXT NOT NULL DEFAULT 'open' CHECK (
    status IN ('open', 'answered', 'resolved', 'closed')
  ),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_inquiries_sector_status
  ON inquiries(sector_id, status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_inquiries_target_location_gist
  ON inquiries USING GIST(target_location);

CREATE TABLE IF NOT EXISTS inquiry_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inquiry_id UUID NOT NULL REFERENCES inquiries(id) ON DELETE CASCADE,
  responder_profile_id UUID NOT NULL REFERENCES practitioner_profiles(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_inquiry_responses_inquiry_id
  ON inquiry_responses(inquiry_id, created_at ASC);

-- ---------------------------------------------------------------------------
-- 5. Direct & Peer-Group Messaging
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inquiry_id UUID REFERENCES inquiries(id) ON DELETE SET NULL,
  title TEXT,
  is_group BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS conversation_participants (
  conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (conversation_id, user_id)
);

CREATE TABLE IF NOT EXISTS messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  sender_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_messages_conversation_created
  ON messages(conversation_id, created_at ASC);

-- ---------------------------------------------------------------------------
-- 6. Cross-Field Problem-Solving Communities
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS communities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  sector_id UUID NOT NULL REFERENCES work_sectors(id),
  created_by_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS community_members (
  community_id UUID NOT NULL REFERENCES communities(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('member', 'moderator')),
  joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (community_id, user_id)
);
