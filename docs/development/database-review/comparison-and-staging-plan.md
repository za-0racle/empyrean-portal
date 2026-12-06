# Production schema comparison and staging plan

Read-only checks performed against Empyrean Academy production on 2026-12-05 using Supabase CLI `db query --remote --read-only`. The catalog and privilege queries are adjacent files. No applicant rows were inspected; no migration, role, policy or data was changed.

## Observed production state

- Migration history reports no versions, but public Phase 1 and Phase 2A tables, their RLS policies, the portal functions, and the active-application index exist. Replaying the first three migrations is expected to encounter existing objects; object presence alone does not establish exact equivalence, so do not repair migration history without a full comparison.
- `tutor-documents` exists and is private, with a 10 MiB limit and PDF/JPEG/PNG MIME types. The `tutor_storage_insert` and `tutor_document_insert` policies exist. The authenticated role has insert privilege on the document metadata column checked. The policy allows applicants to upload directly to paths for their own editable applications. There is no authoritative content inspection in the inspected policies; applicability of any other external scanning service was not verified.
- `portal_transition_tutor_application` exists, and `authenticated` has execute permission. Its current definition allows an owner to submit an editable application if `declaration_acknowledged` is true; authenticated users have update permission on that column. Its definition does not require complete fields or verified documents. RLS and object permissions were inspected, but an end-to-end authorization exploit was not attempted.
- Signup uses the earlier `portal_create_profile` function and its auth trigger exists. The later tutor-signup identity behavior is not present. `portal_applicant_feedback(uuid)` and all five Phase 2B.2 text columns are absent.
- `202612050003_application_fail_closed.sql` is local and not reflected in the observed production state. It revokes the entire transition RPC, including administrator transitions; this tradeoff must be reviewed before any use. The older migrations' existence does not prove their complete schema, constraint or privilege equivalence.
- The account can see only one Empyrean project; the other listed project has a different name and purpose. No Empyrean staging project was identified. Local Docker/Podman was previously unavailable.

## Risks and local application impact

Existing production policies may permit direct file uploads and submitted applications through API calls even when the web UI hides those actions. No claim is made that files have been uploaded or applications submitted. The current local UI expects fields and functions not yet present in production, so it must not be deployed as-is. No change should be made to production until the owner reviews a specific mitigation and authorizes it.

## Staging work remaining

1. Provision or identify a separate Empyrean staging project, or provide a working Docker/Podman local Supabase stack. Confirm its project reference before using it. Never repoint the current linked production project implicitly.
2. In a disposable isolated environment, apply migrations in order; record each result. Then compare constraints, indexes, grants, triggers, functions and policies against the observed production schema. Reconcile already-existing objects and history through a reviewed plan, not by blindly replaying or marking migrations applied.
3. Create disposable users for anonymous, learner, applicant A, applicant B, instructor and administrator. Verify access isolation, cannot change privileged role, application ownership, duplicate draft prevention, submission restrictions, signed URL access and direct storage API bypass. Verify both allowed and denied actions and remove disposable data only in staging.
4. Verify signup identity, confirmation and restoration; missing or failed workspace lookups; applicant feedback exposure; and draft field persistence. Test fail-closed migration effects on administrator workflows separately.
5. Before real document collection or final submission, implement and test trusted content validation, malware scanning, quarantine, cleanup, versioned declarations and transactional validation. Do not submit documents or enable processing until verified.
6. Take a suitable backup and produce a minimal reviewed production change plan with rollback and a migration-history reconciliation plan. Approval is required before any production modification.
