/**
 * Determines whether a bounty row should be considered active/claimable.
 * Returns false when the sponsor has publicly withdrawn the bounty or
 * declared it non-payable, even if the DB status still says 'open'.
 */
export function isBountyActive(row: {
  withdrawn?: boolean | null;
  dispute_status?: string | null;
  notes?: string | null;
}): boolean {
  if (row.withdrawn) return false;
  if (row.dispute_status === "withdrawn" || row.dispute_status === "disputed") {
    return false;
  }
  // Allow manual override via notes field until a dedicated column exists
  if (row.notes && /\b(withdrawn|not payable|no longer active)\b/i.test(row.notes)) {
    return false;
  }
  return true;
}
