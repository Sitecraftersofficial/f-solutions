insert into public.site_content (key, value)
values (
  'agrovet_hero_intro',
  'Veterinary Medicines, Vaccines and Animal Nutrition Supporting Livestock Production'
)
on conflict (key) do update
set value = excluded.value;
