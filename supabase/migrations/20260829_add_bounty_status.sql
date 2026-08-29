-- Add bounty_status column to allow manual marking of withdrawn/disputed bounties
ALTER TABLE issues
ADD COLUMN IF NOT EXISTS bounty_status TEXT CHECK (bounty_status IN ('active', 'withdrawn', 'disputed')) DEFAULT 'active';

-- Index for filtering performance
CREATE INDEX IF NOT EXISTS idx_issues_bounty_status ON issues(bounty_status);

-- Backfill existing rows as active
UPDATE issues SET bounty_status = 'active' WHERE bounty_status IS NULL;
