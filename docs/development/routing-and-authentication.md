# Routing and authentication

Auth events synchronously invalidate earlier profile results and put authenticated transitions in loading before deferred profile queries. Logged-out sessions clear the profile. Cleanup cancels pending timers, invalidates requests and unsubscribes. Invalid/missing profile errors fail closed. Recovery query flow is preserved. Public views do not wait on auth. Client-side routing is not authorization; effective live RLS remains unverified. Component integration and initial-session failure tests remain necessary.
## Phase 1A

PortalLayout receives the role selected by App after verified profile lookup. Direct HTML routes still resolve to the user?s verified role dashboard. Authentication and recovery forms retain their existing handlers. Navigation visibility is not a substitute for database RLS.

## Release boundary

The provider and profile checks are implemented and controller race tests pass, but browser session journeys, account/recovery, role isolation and live RLS are unverified. Phase 4 must test synthetic identities, session transitions and effective policies before protected functionality is released.
