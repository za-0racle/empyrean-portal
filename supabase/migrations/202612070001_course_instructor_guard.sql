-- Local additive guard; review existing instructor assignments and production schema before application.
begin;
create or replace function public.portal_validate_course_instructor() returns trigger
language plpgsql set search_path = '' as $$
begin
 if new.instructor_id is not null and not exists (
   select 1 from public.profiles where id = new.instructor_id and role = 'instructor'
 ) then raise exception 'Assigned instructor must have instructor role'; end if;
 return new;
end $$;
create trigger course_validate_instructor before insert or update of instructor_id on public.courses
for each row execute function public.portal_validate_course_instructor();
commit;
