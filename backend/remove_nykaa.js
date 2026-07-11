const { MongoClient } = require('mongodb');

async function run() {
  const client = new MongoClient('mongodb://localhost:27017');
  await client.connect();
  const db = client.db('prs');
  const col = db.collection('perfumes');

  // Remove entries where storeName is Nykaa
  const r1 = await col.updateMany(
    {},
    { $pull: { purchaseLinks: { storeName: 'Nykaa' } } }
  );
  console.log('Removed by store name "Nykaa":', r1.modifiedCount, 'documents');

  // Also check for any with nykaa in URL
  const r2 = await col.updateMany(
    {},
    { $pull: { purchaseLinks: { storeName: 'nykaa' } } }
  );
  console.log('Removed by store name "nykaa":', r2.modifiedCount, 'documents');

  // Verify
  const remaining = await col.countDocuments({ 'purchaseLinks.storeName': /nykaa/i });
  console.log('Remaining Nykaa entries:', remaining);

  await client.close();
  console.log('Done!');
}

run().catch(console.error);
