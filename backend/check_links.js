const { MongoClient } = require('mongodb');

async function run() {
  const client = new MongoClient('mongodb://localhost:27017');
  await client.connect();
  const db = client.db('prs');
  const col = db.collection('perfumes');

  // Check what store names actually exist
  const sample = await col.find(
    { purchaseLinks: { $exists: true, $not: { $size: 0 } } },
    { projection: { name: 1, brand: 1, 'purchaseLinks.storeName': 1, 'purchaseLinks.url': 1 } }
  ).limit(3).toArray();

  console.log('Sample purchase links:');
  sample.forEach(p => {
    console.log(`\n${p.brand} - ${p.name}`);
    p.purchaseLinks?.forEach(l => console.log(`  [${l.storeName}] ${l.url}`));
  });

  // Find any that have nykaa in URL
  const nykaaUrls = await col.countDocuments({ 'purchaseLinks.url': /nykaa/i });
  console.log('\nDocs with nykaa in URL:', nykaaUrls);

  await client.close();
}

run().catch(console.error);
