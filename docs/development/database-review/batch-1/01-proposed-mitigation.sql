-- PROPOSAL ONLY: run only after backup, exact target verification, and owner approval.
-- Preconditions: verify policy/grant inventory and exact function body immediately before execution.
begin;
do $patch$
declare
  definition text;
  expected text := $needle$if not v_application.declaration_acknowledged then raise exception 'Declaration is required'; end if;$needle$;
  replacement text := $replacement$raise exception 'Application submission is temporarily unavailable';$replacement$;
begin
  select pg_get_functiondef('public.portal_transition_tutor_application(uuid,text,text,text)'::regprocedure) into definition;
  if definition is null or md5(definition) <> '24806027527490183a223bf4dfdfa264' or position(expected in definition) = 0
     or position(expected in substring(definition from position(expected in definition) + length(expected))) > 0 then
    raise exception 'Unexpected transition function definition; stop and review';
  end if;
  execute replace(definition, expected, replacement);
end
$patch$;
drop policy if exists tutor_storage_insert on storage.objects;
drop policy if exists tutor_document_insert on public.tutor_documents;
revoke insert on public.tutor_documents from anon, authenticated;
revoke insert (application_id,category,object_path,original_filename,file_size,mime_type)
  on public.tutor_documents from anon, authenticated;
commit;
