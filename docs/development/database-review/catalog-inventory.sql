-- Read-only catalog inventory. No table rows or credentials are collected.
select 'table' as kind, n.nspname as schema_name, c.relname as object_name,
 jsonb_build_object('rls',c.relrowsecurity,'force_rls',c.relforcerowsecurity,'columns',
 (select jsonb_agg(jsonb_build_object('name',a.attname,'type',format_type(a.atttypid,a.atttypmod),'not_null',a.attnotnull) order by a.attnum) from pg_attribute a where a.attrelid=c.oid and a.attnum>0 and not a.attisdropped)) as details
from pg_class c join pg_namespace n on n.oid=c.relnamespace
where n.nspname='public' and c.relkind in ('r','p')
union all
select 'policy', schemaname, tablename || '.' || policyname, jsonb_build_object('command',cmd,'roles',roles,'using',qual,'check',with_check,'permissive',permissive)
from pg_policies where schemaname in ('public','storage')
union all
select 'function', n.nspname, p.proname, jsonb_build_object('arguments',pg_get_function_identity_arguments(p.oid),'definition',pg_get_functiondef(p.oid))
from pg_proc p join pg_namespace n on n.oid=p.pronamespace
where n.nspname='public' and p.proname like 'portal_%'
union all
select 'trigger', event_object_schema, event_object_table || '.' || trigger_name, jsonb_build_object('event',event_manipulation,'action',action_statement)
from information_schema.triggers where event_object_schema in ('public','auth') and (trigger_name like 'portal_%' or event_object_table='profiles')
union all
select 'bucket', 'storage', id, jsonb_build_object('public',public,'file_size_limit',file_size_limit,'allowed_mime_types',allowed_mime_types)
from storage.buckets where id='tutor-documents'
order by kind,schema_name,object_name;
