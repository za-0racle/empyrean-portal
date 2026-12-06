-- Applicant feedback is returned without confidential review notes.
begin;
create function public.portal_applicant_feedback(p_application_id uuid)
returns table (decision text, applicant_feedback text, reviewed_at timestamptz)
language sql stable security definer set search_path = '' as $$
 select r.decision, r.applicant_feedback, r.reviewed_at
 from public.application_reviews r
 join public.tutor_applications a on a.id = r.application_id
 where a.id = p_application_id and a.applicant_id = (select auth.uid())
   and r.applicant_feedback is not null
 order by r.reviewed_at desc;
$$;
revoke all on function public.portal_applicant_feedback(uuid) from public, anon;
grant execute on function public.portal_applicant_feedback(uuid) to authenticated;
commit;
