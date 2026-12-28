CREATE TABLE IF NOT EXISTS events (
  slug TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  date TEXT NOT NULL,
  iso_date TEXT,
  image TEXT NOT NULL,
  poster INTEGER NOT NULL DEFAULT 0,
  about TEXT NOT NULL,
  link TEXT,
  instagram_post TEXT,
  season TEXT NOT NULL DEFAULT '2026',
  type TEXT NOT NULL,
  accent_color TEXT NOT NULL DEFAULT '#4285f4',
  details_json TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_events_sort ON events (sort_order ASC, created_at DESC);

CREATE TABLE IF NOT EXISTS team_members (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL CHECK (category IN ('leads', 'members', 'design')),
  name TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  initials TEXT NOT NULL,
  accent_color TEXT NOT NULL DEFAULT '#4285f4',
  linkedin_href TEXT NOT NULL,
  image TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_team_category_sort ON team_members (category, sort_order ASC);

CREATE TABLE IF NOT EXISTS media_items (
  id TEXT PRIMARY KEY,
  src TEXT NOT NULL,
  alt TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_media_sort ON media_items (sort_order ASC, created_at DESC);
