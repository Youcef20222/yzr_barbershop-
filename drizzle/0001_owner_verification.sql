ALTER TABLE bookings ADD COLUMN decision_reason TEXT;
--> statement-breakpoint
ALTER TABLE sessions ADD COLUMN verified INTEGER NOT NULL DEFAULT 0 CHECK (verified IN (0, 1));
--> statement-breakpoint
CREATE TABLE owner_challenges (
  id TEXT PRIMARY KEY,
  digest TEXT NOT NULL,
  expires INTEGER NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0
);
