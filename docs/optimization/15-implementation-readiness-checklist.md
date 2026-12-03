# Implementation readiness checklist

- [x] Owner-approved identity, domain, business model and broad design direction documented.
- [x] Current build succeeds in permitted environment with isolated output.
- [x] Existing application changes identified and preserved.
- [ ] Owner-reviewed checkpoint and dedicated optimization branch authorized.
- [ ] Local development and production-preview runtime tested; direct routes and failures checked.
- [ ] Production availability, routes, headers and deployed version checked.
- [ ] Screenshots and responsive review at five specified viewport sizes.
- [ ] Repeated Lighthouse and network baselines; field INP where available.
- [ ] Live Supabase policies, effective privileges, Auth settings, backups and storage reviewed read-only.
- [ ] Role matrix safely tested in isolated environment with synthetic accounts.
- [ ] Functional journeys and manual/automated accessibility verified.
- [ ] Remaining owner decisions documented and approved as appropriate.
- [ ] Explicit approval obtained before implementation; release and rollback plan agreed.

Major runtime and security checks remain open. Phase 0 status INCOMPLETE.

## Phase 0C

Phase 0C: production HTTPS HEAD returned 200 in permitted environment. Browser rendering, route inspection, screenshots, Lighthouse and effective database security remain open. Proposed Git checkpoint and branch require explicit approval; no staging, commit or branch created.
