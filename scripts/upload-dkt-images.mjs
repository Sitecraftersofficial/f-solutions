// One-off script: downloads DKT East Africa product images and uploads them
// to the Supabase Storage bucket "product-images" under dkt/<slug>.webp.
//
// Usage:
//   1. Set env vars: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY
//      (service role key — find it in Supabase Dashboard > Settings > API).
//   2. Run: node scripts/upload-dkt-images.mjs
//
// Requires Node 18+ (built-in fetch). Run "npm i @supabase/supabase-js" if needed.

import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const BUCKET = "product-images";

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error("Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY env vars first.");
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY);

// slug -> DKT East Africa product image URL
const IMAGES = {
  "kiss-classic":
    "https://dkteastafrica.org/wp-content/uploads/2025/08/Kiss-Condoms-Classic-Variant-1024x529.webp",
  "kiss-strawberry":
    "https://dkteastafrica.org/wp-content/uploads/2025/08/Kiss-Condoms-Strawberry-Variant-1024x529.webp",
  "kiss-chocolate":
    "https://dkteastafrica.org/wp-content/uploads/2025/08/Kiss-Condoms-Chocolate-Variant-1024x529.webp",
  "kiss-passion-fruit":
    "https://dkteastafrica.org/wp-content/uploads/2025/08/Kiss-Condoms-Passion-Fruit-Variant-1024x529.webp",
  "kiss-studded":
    "https://dkteastafrica.org/wp-content/uploads/2025/08/Kiss-Condoms-Studded-Variant-1024x529.webp",
  "kiss-extra-time":
    "https://dkteastafrica.org/wp-content/uploads/2025/08/Kiss-Condoms-Extra-Time-Variant-1024x529.webp",
  "kiss-black":
    "https://dkteastafrica.org/wp-content/uploads/2025/08/Kiss-Condoms-Black-Variant-1024x529.webp",
  "kiss-lubricating-gel":
    "https://dkteastafrica.org/wp-content/uploads/2025/08/Kiss-Lubricating-Gel-1024x529.webp",
  "lydia-postpil":
    "https://dkteastafrica.org/wp-content/uploads/2025/08/Lydia-Postpil-1024x529.webp",
  "lydia-postpil-2":
    "https://dkteastafrica.org/wp-content/uploads/2025/08/Lydia-Postpil-2-1024x529.webp",
  "lydia-fine": "https://dkteastafrica.org/wp-content/uploads/2025/08/Lydia-Fine-1024x529.webp",
  "lydia-desolon":
    "https://dkteastafrica.org/wp-content/uploads/2025/08/Lydia-Desolon-1024x529.webp",
  "lydia-contraceptive-injection":
    "https://dkteastafrica.org/wp-content/uploads/2025/08/Lydia-Contraceptive-Injection-1024x529.webp",
  "lydia-copper-t-cu-380a-iud":
    "https://dkteastafrica.org/wp-content/uploads/2025/08/Lydia-Copper-T-CU-380A-1024x529.webp",
  "lydia-cu-375-sleek-iud":
    "https://dkteastafrica.org/wp-content/uploads/2025/08/Lydia-CU-375-Sleek-1024x529.webp",
  "lydia-copper-t-cu-380a-safeload-iud":
    "https://dkteastafrica.org/wp-content/uploads/2025/08/Lydia-Safeload-T-CU-380A-1024x529.webp",
  "lydia-copper-y-cu-380a-iud":
    "https://dkteastafrica.org/wp-content/uploads/2025/08/Lydia-Copper-Y-CU-380A-1024x529.webp",
  "lydia-post-partum-t-cu-380a-iud":
    "https://dkteastafrica.org/wp-content/uploads/2025/08/Lydia-PPIUD-1024x529.webp",
  "avibela-hormonal-intrauterine-system":
    "https://dkteastafrica.org/wp-content/uploads/2025/08/Avibela-Packshot-1024x598.webp",
  levoplant: "https://dkteastafrica.org/wp-content/uploads/2025/08/Levoplant-1024x529.webp",
  "ma-kare": "https://dkteastafrica.org/wp-content/uploads/2025/08/Ma-Kare-1024x529.webp",
  "miso-kare": "https://dkteastafrica.org/wp-content/uploads/2025/08/Miso-Kare-1024x529.webp",
  "ipas-mva-plus": "https://dkteastafrica.org/wp-content/uploads/2025/08/MVA-Kare-1024x529.webp",
};

// Ensure the bucket exists and is public.
const { data: buckets, error: bucketError } = await supabase.storage.listBuckets();
if (bucketError) throw bucketError;
if (!buckets?.some((b) => b.name === BUCKET)) {
  const { error } = await supabase.storage.createBucket(BUCKET, { public: true });
  if (error) throw error;
  console.log(`Created public bucket "${BUCKET}".`);
}

let ok = 0,
  failed = [];
for (const [slug, url] of Object.entries(IMAGES)) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const path = `dkt/${slug}.webp`;
    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(path, buf, { contentType: "image/webp", upsert: true });
    if (error) throw error;
    ok++;
    console.log(`✔ ${path} (${(buf.length / 1024).toFixed(0)} KB)`);
  } catch (e) {
    failed.push(slug);
    console.error(`✖ ${slug}: ${e instanceof Error ? e.message : String(e)}`);
  }
}

console.log(
  `\nDone: ${ok} uploaded, ${failed.length} failed${failed.length ? ": " + failed.join(", ") : ""}.`,
);
if (failed.length > 0) process.exitCode = 1;
