# Authorization matrix

No test account or live administrator connection available. PASS and FAIL are not claimed. All mutation checks require an approved isolated environment and synthetic data; do not test against production data. A dashboard route is presentation, not authorization.

| Actor | Check | Status |
|---|---|---|
| Anonymous | Protected data and dashboards denied | BLOCKED |
| Student | Read own enrollment/resources; other student's data and unenrolled resources denied | BLOCKED |
| Student | Escalate own role, change enrollments or create resources denied | NOT RUN (mutation) |
| Instructor | Read assigned courses/resources; unassigned course resources denied | BLOCKED |
| Instructor | Create resources for assigned course; create on unassigned course denied | NOT RUN (mutation) |
| Admin | Read and administer appropriate data | BLOCKED; mutations NOT RUN |
| All | Repeat direct API checks independent of client UI | BLOCKED |

## Read-only Supabase SQL for owner

Run in SQL editor; review output for sensitive values before sharing. These queries expose schema and policy definitions, not records or secrets. They do not modify settings. Auth settings, redirects, rate limits, backups and storage configuration also require dashboard review.

```sql
select n.nspname as schema_name, c.relname as table_name, c.relrowsecurity as rls_enabled, c.relforcerowsecurity as rls_forced
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relname in ('profiles','courses','enrollments','resources');

select schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
from pg_policies where schemaname = 'public' and tablename in ('profiles','courses','enrollments','resources')
order by tablename, policyname;

select table_name, grantee, privilege_type from information_schema.role_table_grants
where table_schema = 'public' and table_name in ('profiles','courses','enrollments','resources')
order by table_name, grantee, privilege_type;

select table_name, column_name, grantee, privilege_type from information_schema.column_privileges
where table_schema = 'public' and table_name in ('profiles','courses','enrollments','resources')
order by table_name, column_name, grantee;

select table_name, column_name, data_type, is_nullable, column_default
from information_schema.columns where table_schema = 'public'
and table_name in ('profiles','courses','enrollments','resources') order by table_name, ordinal_position;

select schemaname, tablename, indexname, indexdef from pg_indexes
where schemaname = 'public' and tablename in ('profiles','courses','enrollments','resources');

select schemaname, tablename, policyname, roles, cmd, qual, with_check
from pg_policies where schemaname = 'storage';
```

Table grants alone may not show all effective inherited privileges; use `has_table_privilege` and `has_column_privilege` for anon/authenticated plus review role membership, function execution, ownership and policies. Compare outputs with migration, then test permitted and denied operations with isolated identities. Do not paste service-role keys or personal records.

## Phase 0C

Phase 0C: consolidated metadata-only script: `supabase-read-only-inspection.sql`. Live database access unavailable; review role inheritance and security-definer ownership alongside effective privilege results. In an isolated test project, create synthetic Student A/B, Instructor A/B and admin only with owner approval; use a separate anon client. Test each pair for own/other enrollment, enrolled/unenrolled resources, assigned/unassigned instructor resources, denied profile role escalation and enrollment writes, and allowed admin operations using direct API and frontend. Mutations remain NOT RUN.
