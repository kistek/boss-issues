@@ -42,7 +42,18 @@ export async function getUnsolvedIssues(): Promise<GitHubIssue[]> {
   const issues = await db.query<GitHubIssue>(
     `SELECT * FROM github_issues WHERE bounty_amount > 0 AND status = 'open'`
   );
-  return issues.rows;
+
+  // Filter out closed/withdrawn bounties that are still marked open in DB
+  return issues.rows.filter((issue) => {
+    // Exclude if GitHub issue is actually closed
+    if (issue.github_state === 'closed') return false;
+
+    // Exclude if manually marked as withdrawn/disputed
+    if (issue.bounty_status === 'withdrawn' || issue.bounty_status === 'disputed') return false;
+
+    return true;
+  });
 }
 
 export async function syncGitHubIssue(repo: string, number: number): Promise<void> {