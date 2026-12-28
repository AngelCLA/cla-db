# CLA DB 0.1.5 - RxDB 17.8.0 Sync Candidate

This is an unpublished candidate, not a publication announcement. The `0.1.5` patch selection delivers the upstream sync while leaving the external Cloudflare Workers and D1 adapter for the planned `0.2.0` milestone. The sync adds an exported replication endpoint tester and changes replication integrations and dependencies, so the patch version is a pre-1.0 release decision, not a claim that every integration is unchanged.

- Synchronizes RxDB `17.8.0` plus 31 commits through `a4f3dfe36934f44dfb5a0cf656d4fb89742e5e6e`, retaining CLA DB identity and fork constraints.
- Adds `@clatech/db/plugins/replication-endpoint-tester` and incorporates upstream replication changes, including a Supabase late-event deletion fix.
- Changes the RxDB compatibility version from `17.7.2` to `17.8.0`. Clients and servers that check exact versions may require coordinated updates. Storage and integration compatibility must be verified for the candidate before release.
- Updates the manual staging workflow for the candidate without authorizing a staging dispatch or public release. The candidate artifact and local checks are recorded in [candidate evidence](./CANDIDATE.md). Hosted CI and independent verification of the exact artifact remain pending.

Published `0.1.4` evidence remains in [release/0.1.4](../0.1.4/RELEASE_NOTES.md). The [manual vetting and approval procedure](../0.1.2/PUBLISHING.md) describes the staging boundary; its version-specific commands refer to the historical `0.1.2` release and must not be reused unchanged.
