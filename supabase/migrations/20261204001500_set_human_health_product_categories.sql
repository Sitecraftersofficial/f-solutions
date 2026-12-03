insert into public.categories (name, slug, division, description, sort_order)
values (
  'Diabetic care',
  'diabetes-care',
  'human_health',
  'Blood glucose monitoring and diabetes-related diagnostic products.',
  1
)
on conflict (slug) do update
set name = excluded.name,
    division = excluded.division,
    description = excluded.description,
    sort_order = excluded.sort_order;

update public.categories
set name = 'Sexual and Reproductive Health',
    description = 'Condoms, lubricants, contraceptives and other sexual and reproductive health products.',
    sort_order = 2
where slug = 'reproductive-health'
  and division = 'human_health';

update public.products p
set category_id = c.id
from public.categories c
where p.division = 'human_health'
  and c.slug = 'diabetes-care'
  and (
    p.category_id in (
      select id
      from public.categories
      where division = 'human_health'
        and slug = 'medical-devices-diagnostics'
    )
    or coalesce(p.brand, '') ilike '%ACON%'
    or coalesce(p.brand, '') ilike '%On Call%'
  );

update public.products p
set category_id = c.id
from public.categories c
where p.division = 'human_health'
  and c.slug = 'reproductive-health'
  and (
    coalesce(p.brand, '') ilike '%DKT%'
    or p.category_id in (
      select id
      from public.categories
      where division = 'human_health'
        and slug = 'reproductive-health'
    )
  );

delete from public.categories
where division = 'human_health'
  and slug in ('pharmaceuticals', 'medical-devices-diagnostics');
