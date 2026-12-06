# Phase 2B.2 local implementation and acceptance

The implementation is incomplete and must not be activated for recruitment. Camera and signature previews are held only in browser memory and are not persisted. The six-step draft interface saves application text through the Phase 2A service and a new local migration adds the text columns. The migration also removes the known Phase 2A direct-upload policies and revokes the legacy transition RPC; this disables administrator transitions too. It has not been applied or tested against a database, and other existing storage policies must be inspected.

| Acceptance criterion | Status |
| --- | --- |
| Six steps | Partial: navigation, existing text fields and review provided; complete validation, document and declaration workflow missing. |
| Draft saving and restoration | Implemented for text, pending database integration testing. |
| Camera capture and photo upload | Temporary browser previews only; permissions, mobile fallbacks and track cleanup need browser testing. |
| Photo crop, reposition, rotation, replacement | Missing; temporary preview can be removed or retaken. |
| Draw and upload signature | Temporary preview, undo and clear implemented; no secure persistence or full blank image validation. |
| Signature and declaration records | Missing. |
| Protected media and document processing | Missing: authoritative image decoder/re-encoder, PDF parser and malware scanner integration are required. |
| Quarantine and cleanup | Missing; do not collect real files. |
| Backend validation and transactional submission | Missing; old RPC disabled by local migration only. |
| Submitted declaration immutability | Missing. |
| Submission confirmation | Missing; submission unavailable. |
| Automated tests and build | See turn report; mocked tests are not integration tests. |

Browser acceptance matrix: Android Chrome, iOS Safari, desktop Chrome, Microsoft Edge, desktop Safari and tablet browsers are all **not tested**. For each, verify permission grant and denial, camera switching and cleanup, photo selection, drawing with available pointer devices, upload fallback, orientation changes, accessibility and responsive layout. No physical devices were tested.

Security prerequisites: approved secure image decoder and re-encoder with image dimension limits and EXIF removal; trusted PDF structure inspection; a configured malware scanner; authenticated staged quarantine uploads compatible with deployment request limits; private media storage with verified-only access and restricted signatures; retryable, idempotent cleanup protected against deleting referenced records; transactional versioned declaration and submission validation; audit events; and database/storage authorization testing. Retention periods and privacy notices require institutional approval. Existing tutor accounts without a reliable applicant record should use the explicit start-application action or administrator-assisted recovery; no metadata-based backfill is authorized.
