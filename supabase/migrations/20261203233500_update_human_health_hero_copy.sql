insert into public.site_content (key, value)
values (
  'human_health_hero_intro',
  'Pharmaceuticals, Sexual and Reproductive Health Products, Medical Devices, Diagnostics and Healthcare Supplies for Hospitals, Pharmacies, Clinics, Laboratories and Governmental or Non-Governmental Healthcare Institutions across Rwanda'
)
on conflict (key) do update
set value = excluded.value;
