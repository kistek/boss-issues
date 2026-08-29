@@ -1,4 +1,5 @@
 import { db } from "../../db";
+import { isBountyActive } from "../../lib/bounty-status";
 
 export async function getUnsolvedIssues() {
   const rows = await db.query(
@@ -8,7 +9,12 @@ export async function getUnsolvedIssues() {
       WHERE b.status = 'open'
         AND i.state = 'open'
     `,
   );
-  return rows;
+
+  return rows.filter((row) => {
+    if (row.github_state === "closed") return false;
+    if (!isBountyActive(row)) return false;
+    return true;
+  });
 }
