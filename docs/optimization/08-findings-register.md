# Findings register

Effort is preliminary engineering effort, excluding unknown approvals and deployment.

| ID | Category | Finding / evidence | Severity | Recommended solution | Effort |
|---|---|---|---|---|---|
| F01 | Conversion | Catalog search, category and enrollment lack handlers, `src/components/Catalog.jsx` | High | Implement and test real search and enrollment journey | M?L |
| F02 | Data accuracy | Admin/instructor overview and catalog include sample data, README and Admin.jsx | High | Connect verified data or clearly label/remove placeholders | M?L |
| F03 | SEO | Initial public HTML empty root; `index.html`, `src/main.js`; metadata absent in entries | High | Assess prerendering and per-page metadata | M |
| F04 | Performance | 15,175,937-byte Logo2 used site-wide and as favicon | High | Create optimized variants; measure transfer and rendering | S?M |
| F05 | Security | Effective production RLS/grants, rate limits and Auth settings unverified; migration alone is not live evidence | High (verification priority; exposure unconfirmed) | Read-only configuration review and role-based tests | M |
| F06 | Privacy | Footer privacy/terms are placeholder anchors, `Footer.jsx`; contact prepares external message | High | Publish reviewed policies and explain data handling | M |
| F07 | Accessibility | Catalog controls lack labels; icon-only links lack names; Contact.jsx radio group not fieldset | Medium | Label controls and audit keyboard/contrast | S?M |
| F08 | Reliability | Restricted build failed spawn EPERM; separate audit build succeeded outside sandbox | Low | Document permitted build environment; verify deployment build | S |
| F09 | Maintenance | Parallel legacy JS/JSX, monolithic CSS and no test scripts | Medium | Inventory usages, consolidate incrementally; add meaningful tests | M?L |
| F10 | Branding | Official brand is Empyrean Edu Consult; approved domain has different wording | Low | Assess discoverability and credibility empirically; preserve domain | S?M |
| F11 | Operations | README staff plan differs from user-confirmed roles and actual addresses | Medium | Reconcile after owner verification; avoid storing unnecessary account identifiers | S |
| F12 | Content | Trust claims and testimonials not independently verified, Contact.jsx/Reviews.jsx | Medium | Obtain evidence and permissions before relying on claims | M |

S < 1 day; M 1?5 days; L > 5 days, estimates depend on scope. No critical finding has been verified; absence of evidence is not evidence of safety.


## Phase 0B verification and dependencies
F01/F02/F03/F06/F07/F09/F11/F12: source-verified observations, runtime impact unverified; resolve in public UX/portal, SEO, privacy/accessibility, foundation and content phases respectively. F04: file dimensions and build-independent disk sizes verified; network impact unverified, performance phase depends on browser metrics. F05: live security unverified, high priority for verification, not a confirmed vulnerability; depends on read-only project access and isolated test accounts. F08: sandbox failure reproduced and successful permitted build confirmed; local runtime still unverified. F10: official name and domain confirmed; effect on credibility and search remains unverified. No severity implies a tested production exploit.

## Phase 0C

Phase 0C: F08 build succeeded previously; production HTTPS HEAD now returns 200 from Vercel, while browser/runtime and source equivalence remain unverified. F05 remains a verification blocker, not a confirmed vulnerability. F01 controls remain source-classified NOT IMPLEMENTED; browser confirmation not performed.
