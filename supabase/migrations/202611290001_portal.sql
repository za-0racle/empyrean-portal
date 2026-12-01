-- Apply in the Supabase SQL editor for a new portal database.
-- Roles are assigned only by a trusted database administrator, never by clients.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role text not null default 'student' check (role in ('student', 'instructor', 'admin')),
  created_at timestamptz not null default now()
);
create table if not exists public.courses (
  id bigint generated always as identity primary key,
  title text not null,
  instructor_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
create table if not exists public.enrollments (
  id bigint generated always as identity primary key,
  student_id uuid not null references public.profiles(id) on delete cascade,
  course_id bigint not null references public.courses(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (student_id, course_id)
);
create table if not exists public.resources (
  id bigint generated always as identity primary key,
  course_id bigint not null references public.courses(id) on delete cascade,
  title text not null,
  url text not null check (url ~* '^https?://'),
  type text not null check (type in ('video', 'pdf', 'assignment', 'link')),
  created_at timestamptz not null default now()
);

create or replace function public.portal_is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin'); $$;
revoke all on function public.portal_is_admin() from public;
grant execute on function public.portal_is_admin() to authenticated;

create or replace function public.portal_create_profile() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name) values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', '')) on conflict (id) do nothing;
  return new;
end;
$$;
drop trigger if exists portal_auth_user_created on auth.users;
create trigger portal_auth_user_created after insert on auth.users for each row execute function public.portal_create_profile();
-- Create profiles for accounts that predate this migration without changing existing roles.
insert into public.profiles (id, full_name)
select id, coalesce(raw_user_meta_data ->> 'full_name', '') from auth.users on conflict (id) do nothing;

alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.enrollments enable row level security;
alter table public.resources enable row level security;

grant select on public.profiles, public.courses, public.enrollments, public.resources to authenticated;
grant insert, update, delete on public.courses, public.enrollments, public.resources to authenticated;
grant usage, select on all sequences in schema public to authenticated;

create policy "users read own profile" on public.profiles for select to authenticated using (id = (select auth.uid()) or public.portal_is_admin());
create policy "users read courses" on public.courses for select to authenticated using (true);
create policy "admin manage courses" on public.courses for all to authenticated using (public.portal_is_admin()) with check (public.portal_is_admin());
create policy "students read own enrollments" on public.enrollments for select to authenticated using (student_id = (select auth.uid()) or public.portal_is_admin());
create policy "admin manage enrollments" on public.enrollments for all to authenticated using (public.portal_is_admin()) with check (public.portal_is_admin());
create policy "students and staff read resources" on public.resources for select to authenticated using (
  public.portal_is_admin() or exists (select 1 from public.enrollments e where e.course_id = resources.course_id and e.student_id = (select auth.uid()))
  or exists (select 1 from public.courses c where c.id = resources.course_id and c.instructor_id = (select auth.uid()))
);
create policy "instructors manage course resources" on public.resources for all to authenticated using (
  public.portal_is_admin() or exists (select 1 from public.courses c join public.profiles p on p.id = c.instructor_id where c.id = resources.course_id and p.id = (select auth.uid()) and p.role = 'instructor')
) with check (
  public.portal_is_admin() or exists (select 1 from public.courses c join public.profiles p on p.id = c.instructor_id where c.id = resources.course_id and p.id = (select auth.uid()) and p.role = 'instructor')
);
