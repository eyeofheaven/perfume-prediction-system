const mongoose = require('mongoose');
const Perfume = require('../backend/src/models/Perfume');
require('dotenv').config({ path: '../backend/.env' });

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/perfume_db';

const NOTE_SYNONYMS = {
  // Vanilla variants
  'vanilla bean': 'vanilla', 'madagascar vanilla': 'vanilla', 'tahitian vanilla': 'vanilla',
  'bourbon vanilla': 'vanilla', 'vanilla absolute': 'vanilla',
  // Rose variants
  'rose de mai': 'rose', 'turkish rose': 'rose', 'bulgarian rose': 'rose',
  'damask rose': 'rose', 'centifolia rose': 'rose', 'may rose': 'rose',
  'rose absolute': 'rose', 'rose otto': 'rose',
  // Jasmine variants
  'jasmine sambac': 'jasmine', 'jasmine absolute': 'jasmine', 'arabian jasmine': 'jasmine',
  'indian jasmine': 'jasmine',
  // Musk variants
  'white musk': 'musk', 'clean musk': 'musk', 'ambrette musk': 'musk',
  'skin musk': 'musk',
  // Citrus
  'italian lemon': 'lemon', 'calabrian bergamot': 'bergamot', 'sicilian lemon': 'lemon',
  'french bergamot': 'bergamot', 'green mandarin': 'mandarin orange',
  // Woods & Resins
  'gray amber': 'amber', 'golden amber': 'amber', 'amber resin': 'amber',
  'amberwood': 'amber', 'ambergris': 'amber',
  'virginia cedar': 'cedarwood', 'atlas cedar': 'cedarwood', 'cedarwood': 'cedar',
  'mysore sandalwood': 'sandalwood', 'australian sandalwood': 'sandalwood',
  'agarwood': 'oud', 'oud wood': 'oud', 'cambodian oud': 'oud',
  'dark patchouli': 'patchouli', 'light patchouli': 'patchouli',
  'haitian vetiver': 'vetiver', 'java vetiver': 'vetiver',
};

function normalize(note) {
  const key = note.trim().toLowerCase();
  if (NOTE_SYNONYMS[key]) {
    // Capitalize first letter of each word
    return NOTE_SYNONYMS[key].split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  }
  return note.trim();
}

async function run() {
  await mongoose.connect(MONGO_URI);
  console.log('✅ Connected to MongoDB');

  const perfumes = await Perfume.find({});
  console.log(`📊 Processing ${perfumes.length} perfumes...`);

  let updated = 0;
  for (const p of perfumes) {
    let changed = false;
    
    const newTop = p.topNotes.map(normalize);
    const newMid = p.middleNotes.map(normalize);
    const newBase = p.baseNotes.map(normalize);

    if (newTop.join() !== p.topNotes.join() || newMid.join() !== p.middleNotes.join() || newBase.join() !== p.baseNotes.join()) {
      p.topNotes = newTop;
      p.middleNotes = newMid;
      p.baseNotes = newBase;
      changed = true;
    }

    if (changed) {
      // Re-trigger pre-save hook to update metadataSoup
      await p.save();
      updated++;
    }
  }

  console.log(`🎉 Done! Updated ${updated} perfumes with normalized notes.`);
  process.exit(0);
}

run().catch(console.error);
