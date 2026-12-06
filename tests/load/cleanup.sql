-- Removes everything the load test made: test events, the LOADT classes and their players
-- (with their progress, quizzes and login tokens), and failed-login rows for the test classes.
-- Real players and classes are not touched: every delete is limited to LOADT / loadtest names.
delete from public.events where device like 'loadtest%' or student_id in (select id from public.students where class_code like 'LOADT%');
delete from public.quiz_sessions where student_id in (select id from public.students where class_code like 'LOADT%');
delete from public.tokens where student_id in (select id from public.students where class_code like 'LOADT%');
delete from public.progress where student_id in (select id from public.students where class_code like 'LOADT%');
delete from public.students where class_code like 'LOADT%';
delete from public.login_fails where class_code like 'LOADT%';
delete from public.classes where code like 'LOADT%';
select (select count(*) from public.classes where code like 'LOADT%') classes_left,
       (select count(*) from public.students where class_code like 'LOADT%') players_left,
       (select count(*) from public.events where device like 'loadtest%') events_left;
