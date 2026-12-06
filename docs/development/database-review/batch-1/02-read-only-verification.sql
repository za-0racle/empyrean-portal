-- READ ONLY. Run before and after; review ALL storage policies and inherited grants.
select 'policy' as kind, schemaname || '.' || tablename || '.' || policyname as name,
 jsonb_build_object('command',cmd,'roles',roles,'using',qual,'check',with_check,'permissive',permissive) as details
from pg_policies where (schemaname='storage' and tablename='objects') or (schemaname='public' and tablename='tutor_documents')
union all
select 'function','public.portal_transition_tutor_application',jsonb_build_object('definition',pg_get_functiondef('public.portal_transition_tutor_application(uuid,text,text,text)'::regprocedure),'authenticated_execute',has_function_privilege('authenticated','public.portal_transition_tutor_application(uuid,text,text,text)','execute'))
union all
select 'privilege','public.tutor_documents',jsonb_build_object('table_insert',has_table_privilege('authenticated','public.tutor_documents','insert'),'application_id_insert',has_column_privilege('authenticated','public.tutor_documents','application_id','insert'),'category_insert',has_column_privilege('authenticated','public.tutor_documents','category','insert'),'object_path_insert',has_column_privilege('authenticated','public.tutor_documents','object_path','insert'),'original_filename_insert',has_column_privilege('authenticated','public.tutor_documents','original_filename','insert'),'file_size_insert',has_column_privilege('authenticated','public.tutor_documents','file_size','insert'),'mime_type_insert',has_column_privilege('authenticated','public.tutor_documents','mime_type','insert'));
