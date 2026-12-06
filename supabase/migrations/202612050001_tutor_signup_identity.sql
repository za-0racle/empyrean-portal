-- Phase 2B.1: local migration only; apply after staging review.
-- Signup intent creates only a student-owned draft, never a privileged role.
begin;
create or replace function public.portal_create_profile() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', '')) on conflict (id) do nothing;
  if new.raw_user_meta_data ->> 'registration_intent' = 'tutor' then
    insert into public.tutor_applications (applicant_id, contact_email)
    values (new.id, new.email)
    on conflict (applicant_id) where status in ('draft','submitted','under_review','additional_information_required') do nothing;
  end if;
  return new;
end;
$$;
commit;
