# boss-issues
Issue Tracking for https://www.boss.dev

## Issue #7: Share widget doesn't update if you modify bounty amount

This issue is caused by caching of the badge image URL, which does not update immediately when the bounty amount changes.

### Solution

The badge URL includes a query parameter with the bounty's global ID (`gid`). To ensure the badge updates when the bounty amount changes, the badge URL should include a cache-busting query parameter that changes whenever the bounty amount is updated.

### Implementation

- Add a `last_updated` timestamp or version parameter to the badge URL.
- The badge endpoint should use this parameter to serve fresh data.
- Document the caching behavior and recommend clients to respect cache headers or use the version parameter.

### Note

This repository currently only contains issue tracking and no codebase to fix the badge caching directly. The fix should be applied in the badge generation service at https://api.boss.dev or the frontend that generates the badge URL.

### Workaround

If immediate update is critical, manually refresh the badge URL by changing the query parameter or clearing caches.

### Badge example with cache-busting parameter

```
https://img.shields.io/endpoint.svg?url=https://api.boss.dev/badge/bounty%3Fgid%3Dboss%2Fhe1loz5bgrlekspz77w9i8&v=20260731
```

Where `v=20260731` is a version or timestamp that changes on bounty update.

---

This README documents the issue and recommended approach to fix it.
