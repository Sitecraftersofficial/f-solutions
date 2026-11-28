-- ============================================================
-- Trim the ACON "On Call" / medical device product list to the
-- 9 products F-Solutions actually distributes.
--
-- Keeps (by slug):
--   on-call-express-family   (Express Family — US distribution)
--   on-call-pro-bgms         (Pro BGMS — US distribution)
--   on-call-stealth          (Stealth Lancing Device — US distribution)
--   on-call-extra-family     (Extra Family — international only)
--   on-call-sure-family      (Sure Family — international only)
--   on-call-gk-dual          (GK Dual BGMS — international only)
--   on-call-vivid            (Vivid BGMS — international only)
--   on-call-gentouch         (GenTouch Lancing Device — international only)
--   on-call-multipro         (MultiPro System — international only)
--
-- Everything else in the Diabetes Care category is unpublished
-- (kept but hidden from the site). Run in the Supabase SQL Editor.
-- Idempotent: safe to run multiple times.
-- ============================================================

-- Safety rail: make sure the Diabetes Care category exists before touching anything.
do $$
declare
  c record;
begin
  select id into c from public.categories where slug = 'diabetes-care' limit 1;
  if c is null then
    raise notice 'Diabetes Care category not found — nothing to trim.';
    return;
  end if;
end $$;

-- Unpublish everything in Diabetes Care that is NOT one of the 9 kept products.
update public.products
set published = false
where category_id = (select id from public.categories where slug = 'diabetes-care' limit 1)
  and slug not in (
    'on-call-express-family',
    'on-call-pro-bgms',
    'on-call-stealth',
    'on-call-extra-family',
    'on-call-sure-family',
    'on-call-gk-dual',
    'on-call-vivid',
    'on-call-gentouch',
    'on-call-multipro'
  );

-- Show what remains published in the category, so you can confirm the 9 kept ones.
select name, slug, published
from public.products
where category_id = (select id from public.categories where slug = 'diabetes-care' limit 1)
order by name;
