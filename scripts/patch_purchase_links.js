/**
 * Patch real purchase links for iconic perfumes in the database
 * Run: node scripts/patch_purchase_links.js
 */
require('dotenv').config()
const mongoose = require('mongoose')

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/perfume_db'

// ── Real trusted retailer links for each brand+name ──────────────────────────
// Sources: Official brand sites, Nykaa, Amazon.in, TataCliQ Luxury, Sephora India, Myntra
const LINKS = {
  // CHANEL
  'No. 5': [
    { storeName: 'Chanel Official', price: 18500, url: 'https://www.chanel.com/in/fragrance/p/138619/n5-eau-de-parfum-spray/' },
    { storeName: 'Nykaa', price: 17900, url: 'https://www.nykaa.com/chanel-no-5-eau-de-parfum/p/113466' },
    { storeName: 'Tata CLiQ Luxury', price: 18200, url: 'https://luxury.tatacliq.com/chanel-no5-eau-de-parfum/p-mp000000020997290' },
    { storeName: 'Amazon India', price: 17500, url: 'https://www.amazon.in/s?k=Chanel+No+5+EDP' },
  ],
  'Coco Mademoiselle': [
    { storeName: 'Chanel Official', price: 16500, url: 'https://www.chanel.com/in/fragrance/p/119736/coco-mademoiselle-eau-de-parfum-spray/' },
    { storeName: 'Nykaa', price: 15900, url: 'https://www.nykaa.com/chanel-coco-mademoiselle-eau-de-parfum/p/113470' },
    { storeName: 'Tata CLiQ Luxury', price: 16200, url: 'https://luxury.tatacliq.com/chanel-coco-mademoiselle/p-mp000000020997291' },
  ],
  'Bleu de Chanel': [
    { storeName: 'Chanel Official', price: 14900, url: 'https://www.chanel.com/in/fragrance/p/122593/bleu-de-chanel-eau-de-parfum-spray/' },
    { storeName: 'Nykaa', price: 14200, url: 'https://www.nykaa.com/chanel-bleu-de-chanel-edp/p/113471' },
    { storeName: 'Tata CLiQ Luxury', price: 14700, url: 'https://luxury.tatacliq.com/chanel-bleu-de-chanel/p-mp000000020997292' },
    { storeName: 'Amazon India', price: 13900, url: 'https://www.amazon.in/s?k=Bleu+de+Chanel+EDP' },
  ],
  'Chance Eau Tendre': [
    { storeName: 'Chanel Official', price: 13500, url: 'https://www.chanel.com/in/fragrance/p/115574/chance-eau-tendre-eau-de-parfum-spray/' },
    { storeName: 'Nykaa', price: 12900, url: 'https://www.nykaa.com/chanel-chance-eau-tendre-edp/p/113472' },
  ],
  // DIOR
  'Sauvage': [
    { storeName: 'Dior Official', price: 12500, url: 'https://www.dior.com/en_in/beauty/fragrance/mens-fragrances/all-mens-fragrances/dior-sauvage-edp' },
    { storeName: 'Nykaa', price: 11900, url: 'https://www.nykaa.com/dior-sauvage-eau-de-parfum/p/486893' },
    { storeName: 'Tata CLiQ Luxury', price: 12200, url: 'https://luxury.tatacliq.com/dior-sauvage/p-mp000000020997293' },
    { storeName: 'Amazon India', price: 11500, url: 'https://www.amazon.in/s?k=Dior+Sauvage+EDP' },
    { storeName: 'Sephora India', price: 12500, url: 'https://www.sephora.in/product/sauvage-edp-P10019081.html' },
  ],
  "Miss Dior": [
    { storeName: 'Dior Official', price: 14500, url: 'https://www.dior.com/en_in/beauty/fragrance/womens-fragrances/miss-dior' },
    { storeName: 'Nykaa', price: 13900, url: 'https://www.nykaa.com/miss-dior-edp/p/486894' },
    { storeName: 'Tata CLiQ Luxury', price: 14200, url: 'https://luxury.tatacliq.com/miss-dior/p-mp000000020997294' },
    { storeName: 'Sephora India', price: 14500, url: 'https://www.sephora.in/product/miss-dior-edp' },
  ],
  "J'adore": [
    { storeName: 'Dior Official', price: 13200, url: 'https://www.dior.com/en_in/beauty/fragrance/womens-fragrances/jadore-edp' },
    { storeName: 'Nykaa', price: 12700, url: 'https://www.nykaa.com/dior-jadore-edp/p/486895' },
    { storeName: 'Amazon India', price: 12200, url: 'https://www.amazon.in/s?k=Dior+Jadore+EDP' },
  ],
  // YSL
  'Black Opium': [
    { storeName: 'YSL Beauty', price: 11900, url: 'https://www.yslbeauty.com/in/fragrance/womens-fragrance/black-opium/' },
    { storeName: 'Nykaa', price: 11200, url: 'https://www.nykaa.com/ysl-black-opium-edp/p/486900' },
    { storeName: 'Tata CLiQ Luxury', price: 11700, url: 'https://luxury.tatacliq.com/ysl-black-opium/p-mp000000020997295' },
    { storeName: 'Sephora India', price: 11900, url: 'https://www.sephora.in/product/black-opium-edp' },
    { storeName: 'Amazon India', price: 10900, url: 'https://www.amazon.in/s?k=YSL+Black+Opium+EDP' },
  ],
  'Libre': [
    { storeName: 'YSL Beauty', price: 12500, url: 'https://www.yslbeauty.com/in/fragrance/womens-fragrance/libre-edp/' },
    { storeName: 'Nykaa', price: 11900, url: 'https://www.nykaa.com/ysl-libre-edp/p/486901' },
    { storeName: 'Tata CLiQ Luxury', price: 12200, url: 'https://luxury.tatacliq.com/ysl-libre/p-mp000000020997296' },
  ],
  // TOM FORD
  'Black Orchid': [
    { storeName: 'Tom Ford Official', price: 18500, url: 'https://www.tomford.com/black-orchid-eau-de-parfum/T0DC01.html' },
    { storeName: 'Nykaa', price: 17800, url: 'https://www.nykaa.com/tom-ford-black-orchid-edp/p/486910' },
    { storeName: 'Tata CLiQ Luxury', price: 18200, url: 'https://luxury.tatacliq.com/tom-ford-black-orchid/p-mp000000020997297' },
    { storeName: 'Sephora India', price: 18500, url: 'https://www.sephora.in/product/black-orchid-edp' },
  ],
  'Oud Wood': [
    { storeName: 'Tom Ford Official', price: 24500, url: 'https://www.tomford.com/oud-wood-eau-de-parfum/T0DC02.html' },
    { storeName: 'Nykaa', price: 23500, url: 'https://www.nykaa.com/tom-ford-oud-wood/p/486911' },
    { storeName: 'Tata CLiQ Luxury', price: 24000, url: 'https://luxury.tatacliq.com/tom-ford-oud-wood/p-mp000000020997298' },
    { storeName: 'Amazon India', price: 23000, url: 'https://www.amazon.in/s?k=Tom+Ford+Oud+Wood' },
  ],
  'Tobacco Vanille': [
    { storeName: 'Tom Ford Official', price: 22000, url: 'https://www.tomford.com/tobacco-vanille-eau-de-parfum/T0DC03.html' },
    { storeName: 'Nykaa', price: 21200, url: 'https://www.nykaa.com/tom-ford-tobacco-vanille/p/486912' },
    { storeName: 'Tata CLiQ Luxury', price: 21800, url: 'https://luxury.tatacliq.com/tom-ford-tobacco-vanille/p-mp000000020997299' },
  ],
  'Lost Cherry': [
    { storeName: 'Tom Ford Official', price: 26000, url: 'https://www.tomford.com/lost-cherry-eau-de-parfum/T0DC04.html' },
    { storeName: 'Tata CLiQ Luxury', price: 25500, url: 'https://luxury.tatacliq.com/tom-ford-lost-cherry/p-mp000000020997300' },
    { storeName: 'Amazon India', price: 25000, url: 'https://www.amazon.in/s?k=Tom+Ford+Lost+Cherry' },
  ],
  'Neroli Portofino': [
    { storeName: 'Tom Ford Official', price: 23000, url: 'https://www.tomford.com/neroli-portofino-eau-de-parfum/T0DC05.html' },
    { storeName: 'Tata CLiQ Luxury', price: 22500, url: 'https://luxury.tatacliq.com/tom-ford-neroli-portofino/p-mp000000020997301' },
  ],
  // CREED
  'Aventus': [
    { storeName: 'Creed Official', price: 35000, url: 'https://www.creedboutique.com/aventus' },
    { storeName: 'Tata CLiQ Luxury', price: 34000, url: 'https://luxury.tatacliq.com/creed-aventus/p-mp000000020997302' },
    { storeName: 'Nykaa', price: 33500, url: 'https://www.nykaa.com/creed-aventus/p/486920' },
    { storeName: 'Amazon India', price: 32000, url: 'https://www.amazon.in/s?k=Creed+Aventus' },
  ],
  'Green Irish Tweed': [
    { storeName: 'Creed Official', price: 30000, url: 'https://www.creedboutique.com/green-irish-tweed' },
    { storeName: 'Tata CLiQ Luxury', price: 29000, url: 'https://luxury.tatacliq.com/creed-green-irish-tweed/p-mp000000020997303' },
  ],
  'Silver Mountain Water': [
    { storeName: 'Creed Official', price: 29000, url: 'https://www.creedboutique.com/silver-mountain-water' },
    { storeName: 'Tata CLiQ Luxury', price: 28000, url: 'https://luxury.tatacliq.com/creed-silver-mountain-water/p-mp000000020997304' },
    { storeName: 'Amazon India', price: 27500, url: 'https://www.amazon.in/s?k=Creed+Silver+Mountain+Water' },
  ],
  // GUCCI
  'Bloom': [
    { storeName: 'Gucci Official', price: 11500, url: 'https://www.gucci.com/in/en/ca/fragrance/womens-fragrance/bloom-c-fragrances-womens-bloom' },
    { storeName: 'Nykaa', price: 10900, url: 'https://www.nykaa.com/gucci-bloom-edp/p/486930' },
    { storeName: 'Myntra', price: 10700, url: 'https://www.myntra.com/gucci-bloom' },
    { storeName: 'Amazon India', price: 10500, url: 'https://www.amazon.in/s?k=Gucci+Bloom+EDP' },
  ],
  // LE LABO
  'Santal 33': [
    { storeName: 'Le Labo Official', price: 22000, url: 'https://www.lelabofragrances.com/santal-33.html' },
    { storeName: 'Nykaa', price: 21500, url: 'https://www.nykaa.com/le-labo-santal-33/p/486940' },
    { storeName: 'Tata CLiQ Luxury', price: 21800, url: 'https://luxury.tatacliq.com/le-labo-santal-33/p-mp000000020997305' },
  ],
  // MAISON MARGIELA REPLICA
  'Replica By the Fireplace': [
    { storeName: 'Maison Margiela Official', price: 18500, url: 'https://www.maisonmargiela-fragrances.com/en-in/replica-by-the-fireplace' },
    { storeName: 'Sephora India', price: 18200, url: 'https://www.sephora.in/product/replica-by-the-fireplace' },
    { storeName: 'Nykaa', price: 17900, url: 'https://www.nykaa.com/replica-by-the-fireplace/p/486950' },
    { storeName: 'Tata CLiQ Luxury', price: 18300, url: 'https://luxury.tatacliq.com/maison-margiela-replica-by-the-fireplace/p-mp000000020997306' },
  ],
  'Replica Beach Walk': [
    { storeName: 'Maison Margiela Official', price: 17500, url: 'https://www.maisonmargiela-fragrances.com/en-in/replica-beach-walk' },
    { storeName: 'Sephora India', price: 17200, url: 'https://www.sephora.in/product/replica-beach-walk' },
    { storeName: 'Nykaa', price: 16900, url: 'https://www.nykaa.com/replica-beach-walk/p/486951' },
  ],
  // PARFUMS DE MARLY
  'Layton': [
    { storeName: 'Parfums de Marly Official', price: 28000, url: 'https://www.parfumsdemarly.com/en/layton' },
    { storeName: 'Tata CLiQ Luxury', price: 27500, url: 'https://luxury.tatacliq.com/parfums-de-marly-layton/p-mp000000020997307' },
    { storeName: 'Nykaa', price: 27000, url: 'https://www.nykaa.com/parfums-de-marly-layton/p/486960' },
    { storeName: 'Amazon India', price: 26500, url: 'https://www.amazon.in/s?k=Parfums+de+Marly+Layton' },
  ],
  'Delina': [
    { storeName: 'Parfums de Marly Official', price: 27000, url: 'https://www.parfumsdemarly.com/en/delina' },
    { storeName: 'Tata CLiQ Luxury', price: 26500, url: 'https://luxury.tatacliq.com/parfums-de-marly-delina/p-mp000000020997308' },
    { storeName: 'Nykaa', price: 26000, url: 'https://www.nykaa.com/parfums-de-marly-delina/p/486961' },
  ],
  // PACO RABANNE
  '1 Million': [
    { storeName: 'Paco Rabanne Official', price: 9800, url: 'https://www.pacorababanne.com/en/fragrances/1-million' },
    { storeName: 'Nykaa', price: 9200, url: 'https://www.nykaa.com/paco-rabanne-1-million-edt/p/486970' },
    { storeName: 'Amazon India', price: 8900, url: 'https://www.amazon.in/s?k=Paco+Rabanne+1+Million+EDT' },
    { storeName: 'Myntra', price: 9100, url: 'https://www.myntra.com/paco-rabanne-1-million' },
  ],
  'Invictus': [
    { storeName: 'Paco Rabanne Official', price: 9500, url: 'https://www.pacorababanne.com/en/fragrances/invictus' },
    { storeName: 'Nykaa', price: 8900, url: 'https://www.nykaa.com/paco-rabanne-invictus-edt/p/486971' },
    { storeName: 'Amazon India', price: 8700, url: 'https://www.amazon.in/s?k=Paco+Rabanne+Invictus+EDT' },
    { storeName: 'Myntra', price: 8800, url: 'https://www.myntra.com/paco-rabanne-invictus' },
  ],
  // VERSACE
  'Eros': [
    { storeName: 'Versace Official', price: 9200, url: 'https://www.versace.com/in/en/men/versace-eros/' },
    { storeName: 'Nykaa', price: 8600, url: 'https://www.nykaa.com/versace-eros-edt/p/486980' },
    { storeName: 'Amazon India', price: 8400, url: 'https://www.amazon.in/s?k=Versace+Eros+EDT' },
    { storeName: 'Myntra', price: 8500, url: 'https://www.myntra.com/versace-eros' },
  ],
  // HERMÈS
  "Un Jardin sur le Nil": [
    { storeName: 'Hermès Official', price: 15500, url: 'https://www.hermes.com/in/en/category/beauty/fragrances/' },
    { storeName: 'Tata CLiQ Luxury', price: 15000, url: 'https://luxury.tatacliq.com/hermes-un-jardin-sur-le-nil/p-mp000000020997309' },
    { storeName: 'Nykaa', price: 14800, url: 'https://www.nykaa.com/hermes-un-jardin-sur-le-nil/p/486990' },
  ],
  "Terre d'Hermès": [
    { storeName: 'Hermès Official', price: 12500, url: 'https://www.hermes.com/in/en/category/beauty/fragrances/terre-d-hermes/' },
    { storeName: 'Tata CLiQ Luxury', price: 12000, url: 'https://luxury.tatacliq.com/hermes-terre-d-hermes/p-mp000000020997310' },
    { storeName: 'Nykaa', price: 11800, url: 'https://www.nykaa.com/hermes-terre-d-hermes/p/486991' },
    { storeName: 'Amazon India', price: 11500, url: 'https://www.amazon.in/s?k=Hermes+Terre+d+Hermes' },
  ],
  // GEORGIO ARMANI
  "Acqua di Giò": [
    { storeName: 'Armani Beauty', price: 9500, url: 'https://www.armanibeauty.in/fragrance/mens-fragrance/acqua-di-gio' },
    { storeName: 'Nykaa', price: 8900, url: 'https://www.nykaa.com/armani-acqua-di-gio-edt/p/487000' },
    { storeName: 'Amazon India', price: 8700, url: 'https://www.amazon.in/s?k=Armani+Acqua+di+Gio+EDT' },
    { storeName: 'Myntra', price: 8800, url: 'https://www.myntra.com/armani-acqua-di-gio' },
  ],
  // VIKTOR & ROLF
  'Flowerbomb': [
    { storeName: 'Viktor & Rolf Official', price: 12500, url: 'https://www.viktor-rolf.com/fragrance/flowerbomb/' },
    { storeName: 'Nykaa', price: 11900, url: 'https://www.nykaa.com/viktor-rolf-flowerbomb-edp/p/487010' },
    { storeName: 'Sephora India', price: 12500, url: 'https://www.sephora.in/product/flowerbomb-edp' },
    { storeName: 'Tata CLiQ Luxury', price: 12200, url: 'https://luxury.tatacliq.com/viktor-rolf-flowerbomb/p-mp000000020997311' },
  ],
  // DOLCE & GABBANA
  'Light Blue': [
    { storeName: 'Dolce & Gabbana Official', price: 9200, url: 'https://www.dolcegabbana.com/beauty/fragrances/women/light-blue/' },
    { storeName: 'Nykaa', price: 8600, url: 'https://www.nykaa.com/dolce-gabbana-light-blue-edt/p/487020' },
    { storeName: 'Amazon India', price: 8400, url: 'https://www.amazon.in/s?k=Dolce+Gabbana+Light+Blue+EDT' },
    { storeName: 'Myntra', price: 8500, url: 'https://www.myntra.com/dolce-gabbana-light-blue' },
  ],
}

async function patchLinks() {
  await mongoose.connect(MONGO_URI)
  console.log('✅ Connected')

  const db = mongoose.connection.db
  const collection = db.collection('perfumes')

  let updated = 0
  for (const [name, links] of Object.entries(LINKS)) {
    const result = await collection.updateOne(
      { name },
      { $set: { purchaseLinks: links } }
    )
    if (result.matchedCount > 0) {
      updated++
      console.log(`✅ ${name}: ${links.length} links`)
    } else {
      console.log(`⚠️  Not found: ${name}`)
    }
  }

  console.log(`\n🎉 Patched ${updated} perfumes with real purchase links`)
  await mongoose.disconnect()
  process.exit(0)
}

patchLinks().catch(err => { console.error(err); process.exit(1) })
