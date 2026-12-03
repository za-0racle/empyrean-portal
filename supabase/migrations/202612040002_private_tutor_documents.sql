begin;
-- Never change an existing bucket implicitly; stop if it is public or has incompatible limits.
do $$ begin
 if exists (select 1 from storage.buckets where id='tutor-documents' and (public is distinct from false or file_size_limit is distinct from 10485760 or allowed_mime_types is distinct from array['application/pdf','image/jpeg','image/png']::text[])) then
   raise exception 'Existing tutor-documents bucket requires manual security review';
 end if;
end $$;
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('tutor-documents','tutor-documents',false,10485760,array['application/pdf','image/jpeg','image/png']) on conflict (id) do nothing;
-- Upload path: <auth user UUID>/<application UUID>/<unique filename>; replacements/deletions are not granted.
create policy tutor_storage_insert on storage.objects for insert to authenticated with check (
 bucket_id = 'tutor-documents' and (storage.foldername(name))[1] = (select auth.uid())::text
 and exists (select 1 from public.tutor_applications a where a.id::text = (storage.foldername(name))[2] and a.applicant_id = (select auth.uid()) and a.status in ('draft','additional_information_required'))
);
create policy tutor_storage_read on storage.objects for select to authenticated using (
 bucket_id = 'tutor-documents' and (public.portal_is_admin() or ((storage.foldername(name))[1] = (select auth.uid())::text and exists (select 1 from public.tutor_applications a where a.id::text = (storage.foldername(name))[2] and a.applicant_id = (select auth.uid()))))
);
grant insert (application_id,category,object_path,original_filename,file_size,mime_type) on public.tutor_documents to authenticated;
create policy tutor_document_insert on public.tutor_documents for insert to authenticated with check (
 exists (select 1 from public.tutor_applications a where a.id = application_id and a.applicant_id = (select auth.uid()) and a.status in ('draft','additional_information_required') and split_part(object_path,'/',1) = (select auth.uid())::text and split_part(object_path,'/',2) = a.id::text)
 and exists (select 1 from storage.objects o where o.bucket_id='tutor-documents' and o.name=object_path)
);
commit;
