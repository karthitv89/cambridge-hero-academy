-- Test data for the load test: 8 test classes (LOADT1-LOADT8), 400 test players (LT0001-LT0400), PIN 4321.
-- Players are dated 2 days back so they don't count against the "new players per hour" limit.
-- Remove everything with cleanup.sql.
insert into public.classes (code, name, created_by)
  select 'LOADT' || c, 'Load test ' || c, 'load test' from generate_series(1, 8) c
  on conflict (code) do nothing;
insert into public.students (class_code, name, name_key, emo, pin_hash, created_at)
  select 'LOADT' || (1 + (i - 1) / 50), 'LT' || lpad(i::text, 4, '0'), 'lt' || lpad(i::text, 4, '0'), '🤖',
         extensions.crypt('4321', extensions.gen_salt('bf')), now() - interval '2 days'
  from generate_series(1, 400) i
  on conflict do nothing;
insert into public.progress (student_id)
  select s.id from public.students s where s.class_code like 'LOADT%'
  on conflict (student_id) do nothing;
select (select count(*) from public.classes where code like 'LOADT%') classes,
       (select count(*) from public.students where class_code like 'LOADT%') players;
