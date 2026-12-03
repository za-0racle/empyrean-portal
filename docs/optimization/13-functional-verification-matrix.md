# Functional verification matrix

| Flow | Status | Evidence / blocker |
|---|---|---|
| Homepage, public navigation and direct refresh | BLOCKED | No browser runtime test |
| Mobile menu and responsive layouts | BLOCKED | No screenshots or interactive browser |
| Catalog display | BLOCKED | Rendering unverified |
| Catalog search, filter, enroll | NOT RUN | No React handlers in Catalog.jsx; source indicates not implemented |
| Contact validation and draft without send | BLOCKED | Source prepares external draft; no interactive verification |
| Login, signup, recovery, account, logout | BLOCKED | No approved synthetic environment/accounts |
| Student, instructor and admin dashboards, role routing | BLOCKED | No approved synthetic accounts |
| Course and resource visibility, loading/empty/error | BLOCKED | Live data/policies and browser not tested |
| Auth unavailable and invalid routes | NOT RUN | Source gates page rendering on authReady; behavior not tested |

Source existence and returned SQL role assignments do not establish full journey success. Use approved synthetic accounts and avoid sending enquiries or changing production records.

## Phase 0C

Phase 0C: no new browser result obtained. Catalog search, filter and enroll are NOT IMPLEMENTED based on source inspection; interactive confirmation remains NOT RUN. All authenticated flows remain BLOCKED pending isolated synthetic accounts.
