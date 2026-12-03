update public.partners
set website = case lower(trim(name))
  when 'dkt international' then 'https://dkteastafrica.org/'
  when 'acon laboratories' then 'https://www.aconlabs.com/'
  when 'wafi' then 'https://wafi.nl/'
  when 'rwanda diabetic association' then 'https://rwandadiabetes.rw/'
end
where lower(trim(name)) in (
  'dkt international',
  'acon laboratories',
  'wafi',
  'rwanda diabetic association'
);
