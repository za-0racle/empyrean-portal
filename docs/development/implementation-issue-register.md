# Implementation issue register

| ID | Issue | Severity | Status / next step | Phase |
|---|---|---|---|---|
| P1-01 | Auth lifecycle integration | High | Partial: synchronous invalidation and synthetic controller tests; React session integration remains untested | 1 |
| P1-02 | Live Supabase authorization | High | Blocked pending authorized read-only access; verify before release | security |
| P1-03 | Shared layouts, UI and configuration | Medium | Partial: public layout and feedback; auth/portal layouts, component coverage and config validation remain | 1 |
| P1-04 | Catalog controls and sample dashboards | High | Deferred pending verified requirements | public UX / portal |
| P1-05 | Images, SEO, accessibility and browser baseline | Medium | Deferred; measure and obtain owner approvals | later optimization |
| P1-06 | Instructor data access | Medium | Implemented service integration; successful publishing still requires isolated integration testing | 1 |
| P1-07 | Error boundary, lint and integration tests | High | Partial: boundary and controller tests added; lint installation stalled, component tests and runtime checks missing | 1 |

## Phase 1A

Phase 1A update: P1-03 shared authentication and portal layouts, used form controls and configuration foundation are implemented; responsive behavior remains unverified. P1-01 React lifecycle integration and P1-07 lint, integration and browser testing remain Phase 1B. P1-02 live Supabase checks remain mandatory before release.

## Phase 1B update

P1-01 remains open: controller race tests pass but React auth integration remains untested. P1-06 gained synthetic tests of query filtering and resource insertion; end-to-end publishing remains unverified. P1-07 remains open: React integration, browser runtime and ESLint unavailable; headless Chrome timed out and npm install was interrupted after slow downloads. P1-02 remains mandatory before production release. No production data was accessed.

## Phase 1C outstanding verification register

| ID | Requirement / implementation | Severity | Verification / exact blocker | Resolution and phase | Release blocking |
|---|---|---|---|---|---|
| V01 | ESLint and React integration | High | Not configured; earlier npm install did not complete | Establish tooling and integration tests in parallel | Yes for final acceptance |
| V02 | Browser automation and dependency vulnerability audit | High | Chrome headless timed out; comprehensive dependency audit unavailable | Restore automation and run full dependency audit in parallel | Yes for final acceptance |
| V03 | Responsive, visual, keyboard and public navigation | High | Source layouts exist; no browser screenshots or interaction tests | Browser checks during phases 2?3 | Yes |
| V04 | Auth, session, role isolation, recovery | High | Controller unit tests pass; no browser integration tests | Synthetic account tests in phase 4 | Yes |
| P1-02 | Effective Supabase grants and policies | High | No authorized live read-only connection | Review live settings and test isolated roles in phase 4 | Yes, before protected release |
| V05 | End-to-end, security and production readiness | High | Incomplete; no production acceptance testing | Final acceptance | Yes |
| P1-04 | Catalog and sample dashboard functionality | High | Not implemented as live workflows | Later public/portal phases with verified requirements | Depends on release scope |
| P1-05 | Assets, SEO and accessibility optimization | Medium | Performance and accessibility unmeasured | Later design/optimization phases | Depends on agreed acceptance criteria |

These assignments retain the original acceptance requirements; none of the above is closed by deferral. Independent local implementation may continue.

## Phase 2 compilation correction

| ID | Finding | Status / evidence |
|---|---|---|
| P2-ENC-01 | Navbar.jsx began with a UTF-8 BOM that was written back as mojibake bytes before the import during Phase 2 editing, producing Vite invalid-character errors. | Corrected in the preceding Phase 2 work: current file begins with ASCII `import`, without a BOM. Phase 2 modified text files decode as UTF-8; no other confirmed mojibake or invalid characters detected. A pre-existing UTF-8 BOM in README.md is valid and was preserved. Tests: 13 passed; isolated production build: seven entries; Vite development server returned successful transformed-module responses. React browser rendering remains unverified. |

Prior Phase 1 release verification requirements remain open. Browser, accessibility, auth journeys and effective live Supabase authorization require separate verification.

## Phase 3 content and release requirements

Public programme discovery uses existing site descriptions and is not a live course catalog; availability, delivery and descriptions require owner confirmation. Tutor identities and claims, testimonials, contact destinations and regional information require verification. Legal pages explicitly say policies are being prepared and require institutional approval before release. Browser, accessibility, auth and live Supabase authorization checks remain open. Robots directives are not access control.

## Phase 3B remaining requirements

Existing staff roles, photographs, regional addresses, contact destinations and other public claims require owner confirmation before release. Testimonials remain withheld. Privacy and terms remain unapproved. Public HTML remains client-rendered with no prerendering; authenticated modules remain eagerly imported. ESLint, React integration, browser responsive/accessibility, auth journeys, dependency security and live Supabase policy checks remain open. See phase3-owner-confirmation.md.

## Phase 3C release tracking

Public summary snapshots and lazy portal chunks are implemented. Browser verification of snapshot replacement, interactive forms, visual layout and code splitting remains open. Live RLS, auth journeys, ESLint, React integration, accessibility, dependency security, production routing, owner content, contact destinations and legal approvals remain release requirements. Query-based programme details are not individually prerendered.
