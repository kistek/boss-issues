-- Add bounty_status column to support manual withdrawal/dispute tracking
ALTER TABLE github_issues ADD COLUMN IF NOT EXISTS bounty_status TEXT DEFAULT 'active';

-- Index for filtering performance
CREATE INDEX IF NOT EXISTS idx_github_issues_bounty_status ON github_issues(bounty_status);

-- Backfill existing rows
UPDATE github_issues SET bounty_status = 'active' WHERE bounty_status IS NULL;