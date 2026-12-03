update public.categories
set description = 'Treatment and prevention products.'
where slug = 'veterinary-medicines';

update public.categories
set name = 'Sexual and Reproductive Health',
    description = 'Condoms, lubricants, contraceptives and other sexual and reproductive health commodities.'
where slug = 'reproductive-health';

delete from public.categories
where slug in ('vaccines-disease-prevention', 'diabetes-care');

update public.site_content
set value = regexp_replace(
  regexp_replace(value, '(?i)sexual and reproductive-health', 'sexual and reproductive health', 'g'),
  '(?i)(?<!sexual and )reproductive[- ]health',
  'sexual and reproductive health',
  'g'
)
where value ~* 'reproductive[- ]health';

update public.partners
set description = regexp_replace(
  regexp_replace(description, '(?i)sexual and reproductive-health', 'sexual and reproductive health', 'g'),
  '(?i)(?<!sexual and )reproductive[- ]health',
  'sexual and reproductive health',
  'g'
)
where description ~* 'reproductive[- ]health';

update public.products
set short_description = regexp_replace(
      regexp_replace(short_description, '(?i)sexual and reproductive-health', 'sexual and reproductive health', 'g'),
      '(?i)(?<!sexual and )reproductive[- ]health',
      'sexual and reproductive health',
      'g'
    ),
    details = regexp_replace(
      regexp_replace(details, '(?i)sexual and reproductive-health', 'sexual and reproductive health', 'g'),
      '(?i)(?<!sexual and )reproductive[- ]health',
      'sexual and reproductive health',
      'g'
    ),
    specifications = regexp_replace(
      regexp_replace(specifications, '(?i)sexual and reproductive-health', 'sexual and reproductive health', 'g'),
      '(?i)(?<!sexual and )reproductive[- ]health',
      'sexual and reproductive health',
      'g'
    )
where short_description ~* 'reproductive[- ]health'
   or details ~* 'reproductive[- ]health'
   or specifications ~* 'reproductive[- ]health';
