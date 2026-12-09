CREATE TABLE IF NOT EXISTS inquiries (
  id TEXT PRIMARY KEY,
  reference TEXT NOT NULL UNIQUE,
  received_at INTEGER NOT NULL,
  submission TEXT NOT NULL CHECK (json_valid(submission)),
  email_bucket TEXT NOT NULL,
  client_bucket TEXT,
  measured INTEGER NOT NULL DEFAULT 0 CHECK (measured IN (0, 1))
);

CREATE INDEX IF NOT EXISTS inquiries_received ON inquiries(received_at DESC, id DESC);
CREATE INDEX IF NOT EXISTS inquiries_email ON inquiries(email_bucket, received_at);
CREATE INDEX IF NOT EXISTS inquiries_client ON inquiries(client_bucket, received_at);

CREATE TABLE IF NOT EXISTS email_outbox (
  inquiry_id TEXT NOT NULL REFERENCES inquiries(id),
  kind TEXT NOT NULL CHECK (kind IN ('customer', 'office')),
  state TEXT NOT NULL DEFAULT 'pending' CHECK (state IN ('pending', 'sending', 'sent', 'needs_review')),
  attempts INTEGER NOT NULL DEFAULT 0,
  next_at INTEGER NOT NULL,
  lease TEXT,
  lease_until INTEGER,
  uncertain_since INTEGER,
  provider_id TEXT,
  last_error TEXT,
  PRIMARY KEY (inquiry_id, kind)
);

CREATE INDEX IF NOT EXISTS email_outbox_pending ON email_outbox(state, next_at, lease_until);
CREATE UNIQUE INDEX IF NOT EXISTS email_outbox_lease ON email_outbox(lease) WHERE lease IS NOT NULL;

CREATE TRIGGER IF NOT EXISTS enqueue_inquiry_email
AFTER INSERT ON inquiries
BEGIN
  INSERT INTO email_outbox (inquiry_id, kind, next_at)
  VALUES (new.id, 'customer', new.received_at), (new.id, 'office', new.received_at);
END;
