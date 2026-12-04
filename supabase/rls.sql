-- Run after `prisma migrate deploy`. Defense in depth: the app uses server-side Prisma
-- with explicit authorization, and these policies protect any direct Supabase access.

create or replace function public.is_faculty() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'FACULTY', false);
$$;

-- Enable RLS on every student-owned table
alter table "User" enable row level security;
alter table "PracticalSubmission" enable row level security;
alter table "AlaSubmission" enable row level security;
alter table "QuizResponse" enable row level security;
alter table "Doubt" enable row level security;
alter table "StudentProject" enable row level security;
alter table "StudentProgress" enable row level security;
alter table "StudentNote" enable row level security;
alter table "Notification" enable row level security;

create policy user_self on "User" for select using (id = auth.uid() or public.is_faculty());
create policy pract_own on "PracticalSubmission" for all using ("studentId" = auth.uid() or public.is_faculty()) with check ("studentId" = auth.uid() or public.is_faculty());
create policy ala_own on "AlaSubmission" for all using ("studentId" = auth.uid() or public.is_faculty()) with check ("studentId" = auth.uid() or public.is_faculty());
create policy quiz_own on "QuizResponse" for all using ("studentId" = auth.uid() or public.is_faculty()) with check ("studentId" = auth.uid() or public.is_faculty());
create policy doubt_own on "Doubt" for all using ("studentId" = auth.uid() or public.is_faculty()) with check ("studentId" = auth.uid() or public.is_faculty());
create policy proj_own on "StudentProject" for all using ("studentId" = auth.uid() or public.is_faculty()) with check ("studentId" = auth.uid() or public.is_faculty());
create policy prog_own on "StudentProgress" for all using ("studentId" = auth.uid() or public.is_faculty()) with check ("studentId" = auth.uid() or public.is_faculty());
create policy note_own on "StudentNote" for all using ("studentId" = auth.uid()) with check ("studentId" = auth.uid());
create policy notif_own on "Notification" for all using ("userId" = auth.uid() or public.is_faculty());

-- Storage: private buckets. Faculty documents are never readable by students.
insert into storage.buckets (id, name, public) values
  ('course-docs','course-docs',false),
  ('materials','materials',false),
  ('submissions','submissions',false)
on conflict (id) do nothing;

create policy docs_faculty on storage.objects for all
  using (bucket_id = 'course-docs' and public.is_faculty())
  with check (bucket_id = 'course-docs' and public.is_faculty());
create policy materials_faculty_write on storage.objects for all
  using (bucket_id = 'materials' and public.is_faculty())
  with check (bucket_id = 'materials' and public.is_faculty());
-- Students upload only into submissions/<their uid>/...
create policy subs_own on storage.objects for all
  using (bucket_id = 'submissions' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_faculty()))
  with check (bucket_id = 'submissions' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_faculty()));
