-- Local only: close the Phase 2A direct-upload and incomplete-submission paths.
-- Review existing production policies separately; permissive policies may exist outside migrations.
begin;
drop policy if exists tutor_storage_insert on storage.objects;
drop policy if exists tutor_document_insert on public.tutor_documents;
revoke insert on public.tutor_documents from authenticated;
-- Disable the legacy transition RPC until a fully validated transactional replacement exists.
revoke execute on function public.portal_transition_tutor_application(uuid,text,text,text) from authenticated;
alter table public.tutor_applications add column if not exists applicant_full_name text;
alter table public.tutor_applications add column if not exists professional_biography text;
alter table public.tutor_applications add column if not exists relevant_certifications text;
alter table public.tutor_applications add column if not exists available_days text;
alter table public.tutor_applications add column if not exists available_hours text;
grant insert (applicant_full_name,professional_biography,relevant_certifications,available_days,available_hours) on public.tutor_applications to authenticated;
grant update (applicant_full_name,professional_biography,relevant_certifications,available_days,available_hours) on public.tutor_applications to authenticated;
commit;
