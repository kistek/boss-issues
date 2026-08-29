-- Adds explicit withdrawn/dispute tracking so the unsolved feed can
-- filter out bounties that are no longer payable without deleting rows.
ALTER TABLE bounties
  ADD COLUMN IF NOT EXISTS withdrawn BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS dispute_status TEXT CHECK (dispute_status IN ('active','disputed','withdrawn','paid'));

CREATE INDEX IF NOT EXISTS idx_bounties_withdrawn ON bounties(withdrawn);
CREATE INDEX IF NOT EXISTS idx_bounties_dispute_status ON bounties(dispute_status);
