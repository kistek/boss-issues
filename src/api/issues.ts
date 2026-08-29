@@ -42,7 +42,15 @@ export async function getUnsolvedIssues(platform: 'gh') {
     .select('*')
     .eq('platform', platform)
     .eq('status', 'open');
+  // Filter out bounties that are no longer claimable
+  const actionable = (data || []).filter((row) => {
+    if (row.github_state === 'closed') return false;
+    if (row.bounty_status === 'withdrawn' || row.bounty_status === 'disputed') return false;
+    return true;
+  });
 
-  return data || [];
+  return actionable;
 }
