-- RECOVERY DRAFT ONLY. Restores the identified unsafe paths. Requires separate owner approval.
-- Restore only after confirming target, preserving current definitions and assessing data changes.
begin;
do $restore$
declare
 definition text;
 expected text := $needle$raise exception 'Application submission is temporarily unavailable';$needle$;
 replacement text := $replacement$if not v_application.declaration_acknowledged then raise exception 'Declaration is required'; end if;$replacement$;
begin
 select pg_get_functiondef('public.portal_transition_tutor_application(uuid,text,text,text)'::regprocedure) into definition;
 if definition is null or position(expected in definition) = 0 or position(expected in substring(definition from position(expected in definition) + length(expected))) > 0 then
  raise exception 'Unexpected function definition; stop and review';
 end if;
 execute replace(definition, expected, replacement);
end
$restore$;
create policy tutor_storage_insert on storage.objects for insert to authenticated with check (
 bucket_id = 'tutor-documents' and (storage.foldername(name))[1] = (select auth.uid())::text
 and exists (select 1 from public.tutor_applications a where a.id::text = (storage.foldername(name))[2] and a.applicant_id = (select auth.uid()) and a.status in ('draft','additional_information_required'))
);
grant insert (application_id,category,object_path,original_filename,file_size,mime_type) on public.tutor_documents to authenticated;
create policy tutor_document_insert on public.tutor_documents for insert to authenticated with check (
 exists (select 1 from public.tutor_applications a where a.id = application_id and a.applicant_id = (select auth.uid()) and a.status in ('draft','additional_information_required') and split_part(object_path,'/',1) = (select auth.uid())::text and split_part(object_path,'/',2) = a.id::text)
 and exists (select 1 from storage.objects o where o.bucket_id='tutor-documents' and o.name=object_path)
);
commit;
