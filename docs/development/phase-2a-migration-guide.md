# Phase 2A local migration and verification guide

These migrations have not been applied to a database. Do not apply them to production until the existing schema, privileges, policies and functions have been reviewed and the changes have passed staging tests. Take and verify a recoverable backup first. Do not rerun the earlier baseline migration against an existing installation.

## Preflight

- Inspect the current `profiles` schema, role values and constraints, existing triggers, grants and RLS policies; confirm `public.portal_is_admin()` correctly identifies administrators and that its owner and execution privileges are appropriate. The migrations depend on `profiles(id, role)`, `auth.uid()` and that function.
- Inspect all existing Storage policies and grants, including policies that apply to every bucket. PostgreSQL policies can combine permissively; another policy may grant more access than these migrations intend. Check that the `tutor-documents` bucket does not already exist with incompatible settings.
- Confirm the new table, function, index and trigger names are unused. Review service-role and other privileged access separately. The profile role trigger blocks direct changes from `anon` and `authenticated` sessions, but trusted server code and other security-definer functions still require review.
- Confirm existing account creation and profile trigger behavior, and agree a policy for existing users with roles other than `student`. Automatic approval deliberately refuses to change those roles.

## Staging sequence

Apply `202612040001_recruitment_foundation.sql`, followed by `202612040002_private_tutor_documents.sql`, using the project's normal migration tracking. Exercise signup, sign-in, learner profile editing and existing courses/enrolments. With separate test identities, verify cross-user denial, direct role and status changes, private document access and signed URLs, administrator-only reviews, and all valid and invalid state transitions. Confirm approval creates the instructor profile and changes the role atomically, and that a failure rolls back the entire operation. Verify audit records contain no document contents or secrets. Test against actual deployed policies, not just mocked services.

The bucket and client restrict declared MIME type and size; these checks do not establish the true file contents or scan for malware. Add server-side inspection and an agreed retention and cleanup process before using real applicant documents. A successful upload followed by failed metadata insertion can leave an orphaned private object; support must reconcile it without exposing or automatically deleting records.

## Recovery and operations

Stop new recruitment writes if an issue appears. Preserve application, review and audit records; investigate and restore from the verified backup or perform a reviewed, targeted correction. Do not drop tables, delete the bucket or blindly reverse user roles. Reconcile orphaned objects and affected approvals under an approved operational procedure. No notification is sent by the transition function; any future notification should run after the transaction commits, ideally through a durable outbox.

The frontend services and administrator summary are local foundations. A complete applicant upload and administrator review workflow, real database authorization tests, content inspection and operational monitoring still need integration and verification before production use.
