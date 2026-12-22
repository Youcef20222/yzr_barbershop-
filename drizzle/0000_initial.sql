CREATE TABLE availability (
  day_key TEXT PRIMARY KEY,
  opens INTEGER NOT NULL CHECK (opens BETWEEN 0 AND 1410 AND opens % 30 = 0),
  closes INTEGER NOT NULL CHECK (closes BETWEEN 0 AND 1440 AND closes % 30 = 0),
  CHECK (opens < closes OR (opens = 0 AND closes = 0))
);
--> statement-breakpoint
CREATE TABLE bookings (
  id TEXT PRIMARY KEY,
  service TEXT NOT NULL,
  price INTEGER NOT NULL,
  service_date TEXT NOT NULL,
  minute INTEGER NOT NULL CHECK (minute BETWEEN 0 AND 1410 AND minute % 30 = 0),
  name TEXT NOT NULL,
  channel TEXT NOT NULL CHECK (channel IN ('email', 'sms')),
  contact TEXT NOT NULL,
  lang TEXT NOT NULL CHECK (lang IN ('fr', 'en')),
  status TEXT NOT NULL CHECK (status IN ('pending', 'confirmed', 'declined', 'cancelled')),
  payment_due INTEGER NOT NULL DEFAULT 0,
  stripe_session TEXT UNIQUE,
  stripe_attempt INTEGER NOT NULL DEFAULT 0,
  paid INTEGER NOT NULL DEFAULT 0,
  version INTEGER NOT NULL DEFAULT 0,
  notified_version INTEGER NOT NULL DEFAULT -1,
  notification_state TEXT NOT NULL DEFAULT 'none',
  notification_started INTEGER NOT NULL DEFAULT 0,
  archived INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX booked_slot ON bookings(service_date, minute)
  WHERE status IN ('pending', 'confirmed');
--> statement-breakpoint
CREATE TABLE rate_limits (k TEXT PRIMARY KEY, n INTEGER NOT NULL, expires INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE sessions (digest TEXT PRIMARY KEY, expires INTEGER NOT NULL);
