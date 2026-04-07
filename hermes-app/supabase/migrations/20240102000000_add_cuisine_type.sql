alter table public.restaurants add column cuisine_type text not null default 'other';

update public.restaurants set cuisine_type = 'burger'   where id = '11111111-1111-1111-1111-111111111111';
update public.restaurants set cuisine_type = 'japanese' where id = '22222222-2222-2222-2222-222222222222';
update public.restaurants set cuisine_type = 'italian'  where id = '33333333-3333-3333-3333-333333333333';
update public.restaurants set cuisine_type = 'healthy'  where id = '44444444-4444-4444-4444-444444444444';
