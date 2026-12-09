CREATE TABLE IF NOT EXISTS inquiry_reference_sequence (
  singleton INTEGER PRIMARY KEY CHECK (singleton = 1),
  next_number INTEGER NOT NULL CHECK (next_number >= 1001)
);

INSERT INTO inquiry_reference_sequence (singleton, next_number)
VALUES (1, 1001)
ON CONFLICT(singleton) DO NOTHING;

CREATE TRIGGER IF NOT EXISTS advance_inquiry_reference
AFTER INSERT ON inquiries
WHEN NEW.reference = (SELECT 'V-' || next_number FROM inquiry_reference_sequence WHERE singleton = 1)
BEGIN
  UPDATE inquiry_reference_sequence SET next_number = next_number + 1 WHERE singleton = 1;
END;
