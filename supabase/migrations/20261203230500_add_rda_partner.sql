insert into public.partners (name, description, logo_url, website, visible, sort_order)
select
  'Rwanda Diabetic Association',
  'Promoting diabetes care and supporting people living with diabetes in Rwanda.',
  null,
  'https://rwandadiabetes.rw/',
  true,
  4
where not exists (
  select 1
  from public.partners
  where lower(trim(name)) = lower('Rwanda Diabetic Association')
);
