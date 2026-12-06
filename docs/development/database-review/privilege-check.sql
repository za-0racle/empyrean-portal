select jsonb_build_object(
 'transition_execute_authenticated',has_function_privilege('authenticated','public.portal_transition_tutor_application(uuid,text,text,text)','execute'),
 'documents_insert_table',has_table_privilege('authenticated','public.tutor_documents','insert'),
 'documents_insert_application_id',has_column_privilege('authenticated','public.tutor_documents','application_id','insert'),
 'declaration_update',has_column_privilege('authenticated','public.tutor_applications','declaration_acknowledged','update'),
 'portal_signup_trigger_exists',exists(select 1 from pg_trigger t join pg_class c on c.oid=t.tgrelid join pg_namespace n on n.oid=c.relnamespace where n.nspname='auth' and c.relname='users' and t.tgname='portal_auth_user_created' and not t.tgisinternal),
 'tutor_active_index_exists',to_regclass('public.tutor_one_active_application') is not null,
 'feedback_function_exists',to_regprocedure('public.portal_applicant_feedback(uuid)') is not null,
 'new_application_columns',(select coalesce(jsonb_agg(attname order by attname),'[]'::jsonb) from pg_attribute where attrelid='public.tutor_applications'::regclass and attname in ('applicant_full_name','professional_biography','relevant_certifications','available_days','available_hours') and not attisdropped)
) as checks;
