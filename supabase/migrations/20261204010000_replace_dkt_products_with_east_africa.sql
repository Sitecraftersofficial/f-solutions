insert into public.categories (name, slug, division, description, sort_order)
values (
  'Sexual and Reproductive Health',
  'reproductive-health',
  'human_health',
  'Condoms, lubricants, contraceptives and other sexual and reproductive health products.',
  2
)
on conflict (slug) do nothing;

delete from public.products
where lower(trim(brand)) in ('dkt international', 'dkt east africa');

with c as (
  select id from public.categories where slug = 'reproductive-health' limit 1
)
insert into public.products (
  name,
  slug,
  division,
  category_id,
  brand,
  short_description,
  details,
  image_url,
  published
)
select
  v.name,
  v.slug,
  'human_health',
  c.id,
  'DKT East Africa',
  v.short_description,
  v.details,
  '/product-images/dkt/' || v.slug || '.webp',
  true
from c
cross join (values
  (
    'Kiss Classic',
    'kiss-classic',
    'Gently lubricated condoms with a silky natural feel for increased pleasure and sensitivity.',
    'Transparent, straight-walled, teat-ended natural rubber latex condoms with non-spermicidal lubricant and a 53 mm nominal width.'
  ),
  (
    'Kiss Strawberry',
    'kiss-strawberry',
    'Strawberry-scented and coloured condoms.',
    'Red, strawberry-scented, teat-ended natural rubber latex condoms with non-spermicidal lubricant and a 53 mm nominal width.'
  ),
  (
    'Kiss Chocolate',
    'kiss-chocolate',
    'Chocolate-scented and coloured condoms.',
    'Brown, chocolate-scented, teat-ended natural rubber latex condoms with non-spermicidal lubricant and a 53 mm nominal width.'
  ),
  (
    'Kiss Passion Fruit',
    'kiss-passion-fruit',
    'Passion fruit-scented and coloured condoms.',
    'Purple, passion fruit-scented, straight-walled, teat-ended natural rubber latex condoms with non-spermicidal lubricant and a 53 mm nominal width.'
  ),
  (
    'Kiss Studded',
    'kiss-studded',
    'Studded condoms.',
    'Natural-coloured, studded, teat-ended natural rubber latex condoms with non-spermicidal lubricant and a 53 mm nominal width.'
  ),
  (
    'Kiss Extra Time',
    'kiss-extra-time',
    'Gently lubricated condoms with delay lubricant.',
    'Natural-coloured, straight-walled, teat-ended, unscented natural rubber latex condoms with delay lubricant and a 53 mm nominal width.'
  ),
  (
    'Kiss Black',
    'kiss-black',
    'Black-coloured and lubricated condoms.',
    'Black-coloured, straight-walled, teat-ended natural rubber latex condoms with non-spermicidal lubricant and a 53 mm nominal width.'
  ),
  (
    'Kiss Lubricating Gel',
    'kiss-lubricating-gel',
    'A gentle, water-based, non-irritating and greaseless personal lubricant.',
    'Provides comfort during intimate sexual activity by supplementing the body’s natural lubricant.'
  ),
  (
    'Lydia Postpil',
    'lydia-postpil',
    'A one-pill emergency contraceptive for use after unprotected sex or method failure.',
    'One 1.5 mg Levonorgestrel tablet. The source product information says to take within 72 hours after unprotected sex.'
  ),
  (
    'Lydia Postpil 2',
    'lydia-postpil-2',
    'A two-pill emergency contraceptive for use after unprotected sex or method failure.',
    'Two 0.75 mg Levonorgestrel tablets taken 12 hours apart. The source product information says to take within 72 hours after unprotected sex and notes availability in Kenya only.'
  ),
  (
    'Lydia Fine',
    'lydia-fine',
    'A contraceptive pill used to prevent pregnancy.',
    'Each pack contains 21 active tablets (Levonorgestrel 0.15 mg and Ethinylestradiol 0.03 mg) and 7 inert tablets. The source product information also notes it may help regularize the menstrual cycle.'
  ),
  (
    'Lydia Desolon',
    'lydia-desolon',
    'A 21-day active-tablet oral contraceptive pill.',
    'Contains Desogestrel 0.15 mg and Ethinylestradiol 0.03 mg. The source product information notes availability in Kenya only.'
  ),
  (
    'Lydia Contraceptive Injection',
    'lydia-contraceptive-injection',
    'A contraceptive injection containing progestin (DMPA-IM).',
    'Contains 150 mg Medroxyprogesterone acetate, is injected into the muscle by a healthcare provider, and provides 3 months of protection from pregnancy. The source product information notes availability in Kenya only.'
  ),
  (
    'Lydia Copper T Cu 380A IUD',
    'lydia-copper-t-cu-380a-iud',
    'A copper intrauterine device offering up to 10 years of pregnancy prevention.',
    'The source product information describes moisture-resistant packaging and a calibrated insertion tube. IUD insertion is performed by a trained healthcare provider.'
  ),
  (
    'Lydia Cu 375 Sleek IUD',
    'lydia-cu-375-sleek-iud',
    'A small-sized copper intrauterine device offering up to 5 years of pregnancy prevention.',
    'The source product information describes a U-shaped design with flexible side arms and suitability for uterine depths of 4 to 8 cm. IUD insertion is performed by a trained healthcare provider.'
  ),
  (
    'Lydia Copper T Cu 380A Safeload IUD',
    'lydia-copper-t-cu-380a-safeload-iud',
    'A T-shaped copper intrauterine device offering up to 10 years of pregnancy prevention.',
    'The source product information describes Safeload packaging intended to support a no-touch insertion strategy. IUD insertion is performed by a trained healthcare provider.'
  ),
  (
    'Lydia Copper Y Cu 380A IUD',
    'lydia-copper-y-cu-380a-iud',
    'A Y-shaped copper intrauterine device offering up to 5 years of pregnancy prevention.',
    'The source product information describes flexible arms for fundal placement and a nylon suture. IUD insertion is performed by a trained healthcare provider.'
  ),
  (
    'Lydia Post-Partum T Cu 380A IUD',
    'lydia-post-partum-t-cu-380a-iud',
    'A postpartum copper intrauterine device offering up to 10 years of pregnancy prevention.',
    'The source product information describes a longer flexible inserter and suture thread for postpartum use. IUD insertion is performed by a trained healthcare provider.'
  ),
  (
    'Avibela Hormonal Intrauterine System',
    'avibela-hormonal-intrauterine-system',
    'A hormone-releasing intrauterine system for long-term contraception.',
    'A T-shaped device placed inside the uterus that slowly releases Levonorgestrel. The source product information states it offers protection for 8 years and is also used to treat heavy menstrual bleeding.'
  ),
  (
    'Levoplant',
    'levoplant',
    'A two-rod contraceptive implant recommended by WHO.',
    'Each rod contains 75 mg of Levonorgestrel (150 mg total) released slowly in the body. The source product information states it provides pregnancy prevention for up to 3 years. Insertion is performed under the skin of the upper arm by a trained healthcare provider.'
  ),
  (
    'MA-Kare',
    'ma-kare',
    'A combipack containing Mifepristone and Misoprostol.',
    'Contains 1 tablet of Mifepristone 200 mg and 4 tablets of Misoprostol 200 mcg each (800 mcg total). The source product information describes its use for uterine evacuation and miscarriage management.'
  ),
  (
    'Miso-Kare',
    'miso-kare',
    'A pack of 12 Misoprostol tablets, 200 mcg each.',
    'The source product information lists use for postpartum haemorrhage prevention and treatment, cervical ripening, labour induction, miscarriage and post-abortion care, and peptic ulcers induced by non-steroidal anti-inflammatory drugs.'
  ),
  (
    'Ipas MVA Plus',
    'ipas-mva-plus',
    'A manual vacuum aspiration kit for uterine evacuation and endometrial biopsy.',
    'The source product information describes the MVA-Kare kit as containing the Ipas MVA Plus aspirator and 8 Ipas Easy Grip cannula.'
  )
) as v(name, slug, short_description, details);
