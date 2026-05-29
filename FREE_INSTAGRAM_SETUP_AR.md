-- Run this to add BOTH users as admin (just to be safe)
-- Then the admin dashboard will show all subscriptions

delete from public.admin_roles;

insert into public.admin_roles (user_id, email) values
('9ee6c917-85c8-4cfa-a2fd-9bdbadc9cfac', 'jajsj2409@gmail.com'),
('18d92601-97d9-43ce-a31d-c63efaa86537', 'ameenmohmd99981@gmail.com')
on conflict (user_id) do nothing;

select * from public.admin_roles;
