-- Local design foundation only. No client upload or metadata write privileges are granted.
begin;
do $$ begin
 if exists (select 1 from storage.buckets where id='applicant-media' and (public is distinct from false or file_size_limit is distinct from 5242880 or allowed_mime_types is distinct from array['image/jpeg','image/png','image/webp']::text[])) then
  raise exception 'Existing applicant-media bucket requires manual security review';
 end if;
end $$;
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('applicant-media','applicant-media',false,5242880,array['image/jpeg','image/png','image/webp']) on conflict (id) do nothing;
create table public.applicant_media (
 id uuid primary key default gen_random_uuid(),
 application_id uuid not null references public.tutor_applications(id) on delete restrict,
 applicant_id uuid not null references public.profiles(id) on delete restrict,
 category text not null check (category in ('photo','signature')),
 capture_method text not null check (capture_method in ('camera','drawing','upload')),
 object_path text not null unique,
 mime_type text not null check (mime_type in ('image/jpeg','image/png')),
 file_size integer not null check (file_size > 0 and file_size <= 5242880),
 width integer not null check (width > 0 and width <= 12000),
 height integer not null check (height > 0 and height <= 12000),
 processing_status text not null check (processing_status in ('pending_inspection','verified','rejected','pending_deletion')),
 content_sha256 text not null check (content_sha256 ~ '^[0-9a-f]{64}$'),
 active boolean not null default false,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 check ((category='photo' and capture_method in ('camera','upload')) or (category='signature' and capture_method in ('drawing','upload')))
);
create unique index applicant_media_one_active on public.applicant_media(application_id,category) where active;
create index applicant_media_applicant_idx on public.applicant_media(applicant_id,application_id);
create trigger applicant_media_touch before update on public.applicant_media for each row execute function public.portal_touch_updated_at();
alter table public.applicant_media enable row level security;
revoke all on public.applicant_media from anon, authenticated;
-- Server mediation and audited access are required before adding policies or activating collection.
commit;
