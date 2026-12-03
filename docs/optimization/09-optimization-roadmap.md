# Optimization roadmap

Order prioritizes risk and conversion before visual polish. Effort is indicative, not a commitment. Each phase requires a reviewed change set and rollback via reverting the release; database changes additionally require tested backups and migration rollback plans.

| Phase | Objective and scope; affected areas | Dependencies / risks | Deliverable and acceptance / tests | Effort |
|---|---|---|---|---|
| 1. Security and baseline | Verify live Supabase grants/RLS, Auth, headers, privacy and backup; `supabase/`, config | Admin read access; protect private data | Document effective policies; negative/positive role tests with safe accounts; baseline build | M |
| 2. Foundation | Build reliability, route separation, test setup; `src/main.js`, package/config | Environment diagnosis; avoid breaking routes | Repeatable build and route/auth regression suite | M |
| 3. Identity and design | Confirm brand, accessible tokens and components; styles/header/footer | Owner approval and content rights | Consistent responsive components, keyboard and contrast checks | M |
| 4. Public UX and conversion | Wire catalog/enrollment and enquiry paths; Catalog/Contact | Define actual enrollment process and data source | Tested search, filter, CTA and enquiry behavior on five viewports | L |
| 5. Portal | Replace or label sample data, improve dashboard workflows; Admin/Instructor/Dashboard | Role matrix, live data model, access verification | Role-based functional and negative authorization tests | L |
| 6. Performance | Optimize images, loading and bundles; public assets/Vite | Baseline and design variants | Repeatable Lighthouse and waterfall comparisons, image quality checks | M |
| 7. SEO and content | Metadata, crawler delivery, structured data, verified copy; HTML/public components | Approved identity, offerings and indexability | Validate canonical, schema, sitemap and crawlable output | M |
| 8. Accessibility and QA | WCAG review and functional/visual regression across routes | Completed design and features | Manual keyboard/screen-reader tests, automated scans and cross-device signoff | M?L |
| 9. Deployment and monitoring | Deploy approved release; uptime/error/conversion monitoring with consent | Hosting access, privacy approval | Release checklist, rollback rehearsal, post-deploy smoke tests | M |

Do not start implementation until explicitly approved. Phase-specific rollback must include restoring previous assets/configuration; migrations need separately tested restore procedures. Targets are aspirations, not guaranteed scores.


## Approved strategic direction
Use Empyrean Edu Consult as the authoritative brand and preserve the existing domain. Assess the different domain wording for discoverability and credibility, not as an unresolved brand decision. Retain the existing React/Vite/Supabase stack absent verified reasons to change. Design for a global audience with a premium international academic identity, mobile-first responsive behavior, accessible presentation, credible verified content and effective enquiries and enrollment. Secure owner approval of logo treatment, palette, typography, tagline and information architecture. Do not infer curricula, accreditation, partnerships, qualifications, prices or unverified services.
