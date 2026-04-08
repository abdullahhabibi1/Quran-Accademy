-- Run this SQL in your Supabase SQL editor.

create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  full_name text not null,
  email text not null,
  phone text not null,
  subject text not null,
  message text not null,
  created_at timestamptz not null default timezone('utc'::text, now())
);

create table if not exists public.teacher_applications (
  id bigint generated always as identity primary key,
  full_name text not null,
  email text not null,
  phone text not null,
  qualification text not null,
  experience text not null,
  subjects text not null,
  languages text not null,
  timings text not null,
  introduction text not null,
  cv_path text not null,
  created_at timestamptz not null default timezone('utc'::text, now())
);

alter table public.contact_messages enable row level security;
alter table public.teacher_applications enable row level security;

insert into storage.buckets (id, name, public)
values ('teacher-cv', 'teacher-cv', false)
on conflict (id) do nothing;

-- Strict policies: only service role can write/read these resources.
drop policy if exists "service_role_insert_contact_messages" on public.contact_messages;
create policy "service_role_insert_contact_messages"
on public.contact_messages
for insert
to service_role
with check (true);

drop policy if exists "service_role_select_contact_messages" on public.contact_messages;
create policy "service_role_select_contact_messages"
on public.contact_messages
for select
to service_role
using (true);

drop policy if exists "service_role_insert_teacher_applications" on public.teacher_applications;
create policy "service_role_insert_teacher_applications"
on public.teacher_applications
for insert
to service_role
with check (true);

drop policy if exists "service_role_select_teacher_applications" on public.teacher_applications;
create policy "service_role_select_teacher_applications"
on public.teacher_applications
for select
to service_role
using (true);

alter table storage.objects enable row level security;

drop policy if exists "service_role_upload_teacher_cv" on storage.objects;
create policy "service_role_upload_teacher_cv"
on storage.objects
for insert
to service_role
with check (bucket_id = 'teacher-cv');

drop policy if exists "service_role_read_teacher_cv" on storage.objects;
create policy "service_role_read_teacher_cv"
on storage.objects
for select
to service_role
using (bucket_id = 'teacher-cv');
