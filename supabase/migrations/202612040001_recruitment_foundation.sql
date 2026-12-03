-- Phase 2A: local migration. Review against the live schema and policies before applying.
begin;
-- Client sessions must never change their own or another user's role directly.
-- The approval function below runs as its owner; trusted server operations retain access.
create function public.portal_guard_profile_role() returns trigger language plpgsql set search_path = '' as $$
begin
 if new.role is distinct from old.role and current_user in ('anon', 'authenticated') then
   raise exception 'Profile roles cannot be changed directly';
 end if;
 return new;
end $$;
create trigger portal_guard_profile_role before update of role on public.profiles
for each row execute function public.portal_guard_profile_role();
create table public.learner_profiles (
  profile_id uuid primary key references public.profiles(id) on delete cascade,
  telephone text, country text, time_zone text, educational_level text, curriculum text,
  learning_preferences text, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.instructor_profiles (
  profile_id uuid primary key references public.profiles(id) on delete cascade,
  biography text, highest_qualification text, teaching_experience text, specialization text,
  subjects text[] not null default '{}', curriculum_experience text, country text, time_zone text,
  availability text, operational_status text not null default 'inactive' check (operational_status in ('inactive','active','suspended')),
  approved_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.tutor_applications (
  id uuid primary key default gen_random_uuid(), applicant_id uuid not null references public.profiles(id) on delete restrict,
  contact_email text, telephone text, country text, time_zone text, highest_qualification text,
  teaching_experience text, specialization text, subjects text[] not null default '{}', curriculum_experience text,
  preferred_age_groups text, availability text, teaching_arrangements text,
  status text not null default 'draft' check (status in ('draft','submitted','under_review','additional_information_required','approved','rejected','withdrawn')),
  declaration_acknowledged boolean not null default false, submitted_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create unique index tutor_one_active_application on public.tutor_applications(applicant_id) where status in ('draft','submitted','under_review','additional_information_required');
create index tutor_applications_status_idx on public.tutor_applications(status, created_at desc);
create table public.tutor_documents (
  id uuid primary key default gen_random_uuid(), application_id uuid not null references public.tutor_applications(id) on delete restrict,
  category text not null check (category in ('cv','qualification','certification')),
  object_path text not null unique, original_filename text not null, file_size bigint not null check (file_size > 0 and file_size <= 10485760),
  mime_type text not null check (mime_type in ('application/pdf','image/jpeg','image/png')), uploaded_at timestamptz not null default now()
);
create index tutor_documents_application_idx on public.tutor_documents(application_id);
create table public.application_reviews (
  id uuid primary key default gen_random_uuid(), application_id uuid not null references public.tutor_applications(id) on delete restrict,
  reviewer_id uuid not null references public.profiles(id) on delete restrict,
  decision text not null check (decision in ('under_review','additional_information_required','approved','rejected')),
  internal_notes text, applicant_feedback text, reviewed_at timestamptz not null default now()
);
create index application_reviews_application_idx on public.application_reviews(application_id, reviewed_at desc);
create table public.audit_logs (
  id bigint generated always as identity primary key, actor_id uuid references public.profiles(id) on delete restrict,
  action text not null, entity_type text not null, entity_id text not null, metadata jsonb not null default '{}', created_at timestamptz not null default now()
);
create index audit_logs_entity_idx on public.audit_logs(entity_type,entity_id,created_at desc);
create function public.portal_touch_updated_at() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;
create trigger learner_touch before update on public.learner_profiles for each row execute function public.portal_touch_updated_at();
create trigger instructor_touch before update on public.instructor_profiles for each row execute function public.portal_touch_updated_at();
create trigger application_touch before update on public.tutor_applications for each row execute function public.portal_touch_updated_at();

alter table public.learner_profiles enable row level security;
alter table public.instructor_profiles enable row level security;
alter table public.tutor_applications enable row level security;
alter table public.tutor_documents enable row level security;
alter table public.application_reviews enable row level security;
alter table public.audit_logs enable row level security;
revoke all on public.learner_profiles, public.instructor_profiles, public.tutor_applications, public.tutor_documents, public.application_reviews, public.audit_logs from anon, authenticated;
grant select, insert, update on public.learner_profiles to authenticated;
grant select on public.instructor_profiles, public.tutor_applications, public.tutor_documents, public.application_reviews, public.audit_logs to authenticated;
grant insert (applicant_id, contact_email, telephone, country, time_zone, highest_qualification, teaching_experience, specialization, subjects, curriculum_experience, preferred_age_groups, availability, teaching_arrangements, declaration_acknowledged) on public.tutor_applications to authenticated;
grant update (contact_email, telephone, country, time_zone, highest_qualification, teaching_experience, specialization, subjects, curriculum_experience, preferred_age_groups, availability, teaching_arrangements, declaration_acknowledged) on public.tutor_applications to authenticated;
create policy learner_read on public.learner_profiles for select to authenticated using (profile_id = (select auth.uid()) or public.portal_is_admin());
create policy learner_insert on public.learner_profiles for insert to authenticated with check (profile_id = (select auth.uid()));
create policy learner_update on public.learner_profiles for update to authenticated using (profile_id = (select auth.uid())) with check (profile_id = (select auth.uid()));
create policy instructor_read on public.instructor_profiles for select to authenticated using (profile_id = (select auth.uid()) or public.portal_is_admin());
create policy application_read on public.tutor_applications for select to authenticated using (applicant_id = (select auth.uid()) or public.portal_is_admin());
create policy application_insert on public.tutor_applications for insert to authenticated with check (applicant_id = (select auth.uid()) and status = 'draft');
create policy application_update on public.tutor_applications for update to authenticated using (applicant_id = (select auth.uid()) and status in ('draft','additional_information_required')) with check (applicant_id = (select auth.uid()) and status in ('draft','additional_information_required'));
create policy document_read on public.tutor_documents for select to authenticated using (public.portal_is_admin() or exists (select 1 from public.tutor_applications a where a.id = application_id and a.applicant_id = (select auth.uid())));
create policy review_admin_read on public.application_reviews for select to authenticated using (public.portal_is_admin());
create policy audit_admin_read on public.audit_logs for select to authenticated using (public.portal_is_admin());

-- Status changes and approval are executed atomically in this function, never by client table updates.
create function public.portal_transition_tutor_application(p_id uuid, p_status text, p_internal_notes text default null, p_applicant_feedback text default null)
returns void language plpgsql security definer set search_path = '' as $$
declare v_application public.tutor_applications%rowtype; v_admin boolean; v_actor uuid;
begin
 v_actor := auth.uid();
 if v_actor is null then raise exception 'Authentication required'; end if;
 select * into v_application from public.tutor_applications where id = p_id for update;
 if not found then raise exception 'Application not found'; end if;
 v_admin := public.portal_is_admin();
 if p_status = 'submitted' and v_application.status in ('draft','additional_information_required') and v_application.applicant_id = v_actor then
   if not v_application.declaration_acknowledged then raise exception 'Declaration is required'; end if;
 elsif p_status = 'withdrawn' and v_application.status in ('draft','submitted','under_review','additional_information_required') and v_application.applicant_id = v_actor then
   null;
 elsif v_admin and ((v_application.status = 'submitted' and p_status in ('under_review','rejected')) or (v_application.status = 'under_review' and p_status in ('additional_information_required','approved','rejected'))) then
   null;
 else raise exception 'Unauthorized or invalid transition'; end if;
 if p_status = 'approved' then
   if exists (select 1 from public.profiles where id = v_application.applicant_id and role <> 'student') then raise exception 'Applicant role is not eligible for automatic approval'; end if;
   insert into public.instructor_profiles (profile_id, highest_qualification, teaching_experience, specialization, subjects, curriculum_experience, country, time_zone, availability, operational_status, approved_at)
   values (v_application.applicant_id,v_application.highest_qualification,v_application.teaching_experience,v_application.specialization,v_application.subjects,v_application.curriculum_experience,v_application.country,v_application.time_zone,v_application.availability,'active',now())
   on conflict (profile_id) do update set highest_qualification=excluded.highest_qualification, teaching_experience=excluded.teaching_experience, specialization=excluded.specialization, subjects=excluded.subjects, curriculum_experience=excluded.curriculum_experience, country=excluded.country, time_zone=excluded.time_zone, availability=excluded.availability, operational_status='active', approved_at=now();
   update public.profiles set role = 'instructor' where id = v_application.applicant_id and role = 'student';
   if not found then raise exception 'Unable to update applicant role'; end if;
 end if;
 update public.tutor_applications set status=p_status, submitted_at=case when p_status='submitted' then coalesce(submitted_at,now()) else submitted_at end where id=p_id;
 if v_admin and p_status in ('under_review','additional_information_required','approved','rejected') then
   insert into public.application_reviews(application_id,reviewer_id,decision,internal_notes,applicant_feedback) values(p_id,v_actor,p_status,p_internal_notes,p_applicant_feedback);
 end if;
 insert into public.audit_logs(actor_id,action,entity_type,entity_id,metadata) values(v_actor,'application_transition','tutor_application',p_id::text,jsonb_build_object('from',v_application.status,'to',p_status));
end $$;
revoke all on function public.portal_transition_tutor_application(uuid,text,text,text) from public, anon;
grant execute on function public.portal_transition_tutor_application(uuid,text,text,text) to authenticated;
commit;
