/**
 * Perfume Prediction System — Expanded Database Seeder
 * Seeds 80+ iconic real perfumes + 1200 generated perfumes
 * Uses curated Unsplash perfume bottle photography
 */

require('dotenv').config()
const mongoose = require('mongoose')

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/perfume_db'

// ── Curated Unsplash perfume bottle photo IDs (by family) ─────────────────────
const IMAGES = {
  Woody: [
    'https://images.unsplash.com/photo-1547887538-047f814f0d5e?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=400&h=500&fit=crop&q=80',
  ],
  Floral: [
    'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1622618991746-fe6004db3a47?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400&h=500&fit=crop&q=80',
  ],
  Oriental: [
    'https://images.unsplash.com/photo-1619994402978-cf6a5685ab7e?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?w=400&h=500&fit=crop&q=80',
  ],
  Fresh: [
    'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1600612253971-33aea39f4b37?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=400&h=500&fit=crop&q=80',
  ],
  Aromatic: [
    'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1547887538-047f814f0d5e?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1512207736890-6ffed8a84e8d?w=400&h=500&fit=crop&q=80',
  ],
  Citrus: [
    'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1600612253971-33aea39f4b37?w=400&h=500&fit=crop&q=80',
  ],
  Fougère: [
    'https://images.unsplash.com/photo-1512207736890-6ffed8a84e8d?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=400&h=500&fit=crop&q=80',
  ],
  Chypre: [
    'https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1619994402978-cf6a5685ab7e?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?w=400&h=500&fit=crop&q=80',
  ],
  Gourmand: [
    'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1622618991746-fe6004db3a47?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1619994402978-cf6a5685ab7e?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&h=500&fit=crop&q=80',
  ],
  Aquatic: [
    'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1600612253971-33aea39f4b37?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=500&fit=crop&q=80',
  ],
}

function img(family, idx = 0) {
  const arr = IMAGES[family] || IMAGES.Fresh
  return arr[idx % arr.length]
}

// ── 100 Iconic Real Perfumes ──────────────────────────────────────────────────
const ICONIC = [
  // CHANEL
  { name: 'No. 5', brand: 'Chanel', olfactoryFamily: 'Floral', gender: 'feminine', topNotes: ['Neroli', 'Ylang Ylang', 'Bergamot'], middleNotes: ['Rose', 'Jasmine', 'Iris'], baseNotes: ['Sandalwood', 'Vetiver', 'Musk', 'Civet'], price: 18500, longevity: 'long_lasting', sillage: 'strong', season: ['spring', 'summer'], concentration: 'EDP', rating: 4.8, reviewCount: 2100, isFeatured: true, isTrending: true, perfumer: 'Ernest Beaux', launchYear: 1921, description: 'The legendary Chanel No. 5 is the world\'s most iconic fragrance — an aldehyde floral of rare feminine beauty.', imageUrl: img('Floral', 0) },
  { name: 'Coco Mademoiselle', brand: 'Chanel', olfactoryFamily: 'Chypre', gender: 'feminine', topNotes: ['Bergamot', 'Orange', 'Grapefruit'], middleNotes: ['Jasmine', 'Rose', 'Mimosa'], baseNotes: ['Patchouli', 'Vetiver', 'Amber', 'White Musk'], price: 16500, longevity: 'long_lasting', sillage: 'strong', season: ['spring', 'fall'], concentration: 'EDP', rating: 4.7, reviewCount: 1800, isFeatured: true, isTrending: true, perfumer: 'Jacques Polge', launchYear: 2001, description: 'An insolent, sensual fragrance that reveals contradictions: the power of youth, the spontaneity of freedom.', imageUrl: img('Chypre', 0) },
  { name: 'Bleu de Chanel', brand: 'Chanel', olfactoryFamily: 'Woody', gender: 'masculine', topNotes: ['Citrus', 'Grapefruit', 'Bergamot', 'Lemon'], middleNotes: ['Labdanum', 'Nutmeg', 'Jasmine', 'Iso E Super'], baseNotes: ['Sandalwood', 'Cedar', 'White Musk', 'Incense'], price: 14900, longevity: 'long_lasting', sillage: 'strong', season: ['spring', 'fall'], concentration: 'EDP', rating: 4.7, reviewCount: 1950, isFeatured: true, isTrending: false, perfumer: 'Jacques Polge', launchYear: 2010, description: 'Bleu de Chanel is a woody, aromatic fragrance for men — a tribute to masculine freedom.', imageUrl: img('Woody', 0) },
  { name: 'Chance Eau Tendre', brand: 'Chanel', olfactoryFamily: 'Floral', gender: 'feminine', topNotes: ['Grapefruit', 'Quince'], middleNotes: ['Jasmine', 'Iris'], baseNotes: ['White Musk', 'Amber', 'Cedarwood'], price: 13500, longevity: 'moderate', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDP', rating: 4.6, reviewCount: 1600, isFeatured: false, isTrending: true, perfumer: 'Olivier Polge', launchYear: 2010, description: 'A translucent, fluid, and fresh floral fragrance — Chance\'s younger, lighter sister.', imageUrl: img('Floral', 1) },
  { name: 'Allure Homme Sport', brand: 'Chanel', olfactoryFamily: 'Aromatic', gender: 'masculine', topNotes: ['Sea Notes', 'Bergamot', 'Aldehydes'], middleNotes: ['Cedar', 'Vetiver', 'Pepper'], baseNotes: ['Tonka Bean', 'Elemi', 'White Musk'], price: 11500, longevity: 'moderate', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDT', rating: 4.5, reviewCount: 1200, isFeatured: false, isTrending: false, imageUrl: img('Aromatic', 0) },

  // DIOR
  { name: 'Sauvage', brand: 'Dior', olfactoryFamily: 'Aromatic', gender: 'masculine', topNotes: ['Calabrian Bergamot', 'Pepper'], middleNotes: ['Geranium', 'Sichuan Pepper', 'Lavender', 'Pink Pepper'], baseNotes: ['Ambroxan', 'Cedar', 'Vetiver'], price: 12500, longevity: 'long_lasting', sillage: 'strong', season: ['fall', 'summer'], concentration: 'EDP', rating: 4.8, reviewCount: 2500, isFeatured: true, isTrending: true, perfumer: 'François Demachy', launchYear: 2015, description: 'A radically fresh composition, dictated by a name that has the resonance of an open sky — wild, noble, magnetic.', imageUrl: img('Aromatic', 1) },
  { name: 'Miss Dior', brand: 'Dior', olfactoryFamily: 'Floral', gender: 'feminine', topNotes: ['Calabrian Bergamot', 'Grapefruit'], middleNotes: ['Damask Rose', 'Peony', 'Lily of the Valley'], baseNotes: ['Patchouli', 'Sandalwood', 'Musk'], price: 14500, longevity: 'long_lasting', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDP', rating: 4.7, reviewCount: 1700, isFeatured: true, isTrending: true, perfumer: 'François Demachy', launchYear: 2012, description: 'A romantic fragrance of love, freshness, and femininity — as crisp and vivid as a kiss.', imageUrl: img('Floral', 2) },
  { name: "J'adore", brand: 'Dior', olfactoryFamily: 'Floral', gender: 'feminine', topNotes: ['Magnolia', 'Pear', 'Melon'], middleNotes: ['Orchid', 'Violet', 'Rose', 'Ylang Ylang', 'Jasmine'], baseNotes: ['Blackberry Musk', 'Sandalwood', 'Cedar', 'Amber'], price: 13200, longevity: 'long_lasting', sillage: 'strong', season: ['spring', 'summer'], concentration: 'EDP', rating: 4.6, reviewCount: 1900, isFeatured: true, isTrending: false, perfumer: 'Calice Becker', launchYear: 1999, description: 'An absolute femininity, a floral radiance exuding absolute perfection from Dior.', imageUrl: img('Floral', 3) },
  { name: 'Fahrenheit', brand: 'Dior', olfactoryFamily: 'Woody', gender: 'masculine', topNotes: ['Violet Leaf', 'Bergamot', 'Hawthorn'], middleNotes: ['Vetiver', 'Nutmeg', 'Carnation'], baseNotes: ['Leather', 'Amber', 'Balsam', 'Benzoin'], price: 10500, longevity: 'long_lasting', sillage: 'strong', season: ['fall', 'winter'], concentration: 'EDT', rating: 4.5, reviewCount: 1100, isFeatured: false, isTrending: false, launchYear: 1988, description: 'Bold, intense, and daring — Fahrenheit is a woody oriental that defies convention.', imageUrl: img('Woody', 1) },
  { name: 'Hypnotic Poison', brand: 'Dior', olfactoryFamily: 'Oriental', gender: 'feminine', topNotes: ['Apricot', 'Coconut', 'Plum'], middleNotes: ['Jasmine', 'Rose', 'Cinnamon'], baseNotes: ['Sandalwood', 'Almond', 'Musk', 'Vanilla'], price: 11200, longevity: 'long_lasting', sillage: 'strong', season: ['fall', 'winter'], concentration: 'EDT', rating: 4.6, reviewCount: 1300, isFeatured: false, isTrending: true, launchYear: 1998, description: 'Seductive and hypnotic, this sweet oriental captures the essence of irresistible femininity.', imageUrl: img('Oriental', 0) },

  // YSL / YVES SAINT LAURENT
  { name: 'Black Opium', brand: 'Yves Saint Laurent', olfactoryFamily: 'Oriental', gender: 'feminine', topNotes: ['Pink Pepper', 'Orange Blossom', 'Pear'], middleNotes: ['Jasmine', 'Bitter Almond', 'Coffee'], baseNotes: ['Patchouli', 'Cashmere Wood', 'Vanilla', 'White Musk'], price: 11900, longevity: 'long_lasting', sillage: 'strong', season: ['fall', 'winter'], concentration: 'EDP', rating: 4.7, reviewCount: 2000, isFeatured: true, isTrending: true, perfumer: 'Nathalie Lorson', launchYear: 2013, description: 'An addictive floriental with the thrill of ultra-dark coffee and the sweetness of white florals.', imageUrl: img('Oriental', 1) },
  { name: 'Libre', brand: 'Yves Saint Laurent', olfactoryFamily: 'Floral', gender: 'feminine', topNotes: ['Lavender', 'Mandarin Orange', 'Petitgrain'], middleNotes: ['Orange Blossom', 'Jasmine'], baseNotes: ['Musk', 'Cedar', 'Vanilla', 'Amberwood'], price: 12500, longevity: 'long_lasting', sillage: 'strong', season: ['spring', 'fall'], concentration: 'EDP', rating: 4.6, reviewCount: 1500, isFeatured: true, isTrending: true, launchYear: 2019, description: 'The ultimate declaration of freedom — a powerful floral lavender scent for the modern woman.', imageUrl: img('Floral', 0) },
  { name: 'Mon Paris', brand: 'Yves Saint Laurent', olfactoryFamily: 'Floral', gender: 'feminine', topNotes: ['Strawberry', 'Raspberry', 'Pear'], middleNotes: ['Peony', 'Rose', 'White Flowers'], baseNotes: ['Patchouli', 'Musk', 'White Musk'], price: 10200, longevity: 'moderate', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDP', rating: 4.4, reviewCount: 1200, isFeatured: false, isTrending: false, launchYear: 2016, imageUrl: img('Floral', 1) },
  { name: 'La Nuit de L\'Homme', brand: 'Yves Saint Laurent', olfactoryFamily: 'Oriental', gender: 'masculine', topNotes: ['Cardamom', 'Bergamot'], middleNotes: ['Caraway', 'Lavender', 'Cedar'], baseNotes: ['Vetiver', 'Coumarin', 'Amber'], price: 9800, longevity: 'long_lasting', sillage: 'moderate', season: ['fall', 'winter'], concentration: 'EDT', rating: 4.5, reviewCount: 1400, isFeatured: false, isTrending: false, launchYear: 2009, description: 'Sensual, warm, and mysterious — a seductive fragrance for the man who knows his desires.', imageUrl: img('Oriental', 2) },
  { name: 'Y EDP', brand: 'Yves Saint Laurent', olfactoryFamily: 'Woody', gender: 'masculine', topNotes: ['Bergamot', 'Ginger', 'Apple'], middleNotes: ['Geranium', 'Sage'], baseNotes: ['Cedar', 'Vetiver', 'Amberwood'], price: 11500, longevity: 'long_lasting', sillage: 'strong', season: ['spring', 'fall'], concentration: 'EDP', rating: 4.6, reviewCount: 1100, isFeatured: false, isTrending: true, launchYear: 2018, imageUrl: img('Woody', 2) },

  // TOM FORD
  { name: 'Black Orchid', brand: 'Tom Ford', olfactoryFamily: 'Oriental', gender: 'unisex', topNotes: ['Truffle', 'Bergamot', 'Black Currant', 'Ylang Ylang'], middleNotes: ['Orchid', 'Spices', 'Lotus Wood'], baseNotes: ['Sandalwood', 'Dark Chocolate', 'Patchouli', 'Incense', 'Amber'], price: 18500, longevity: 'long_lasting', sillage: 'enormous', season: ['fall', 'winter'], concentration: 'EDP', rating: 4.7, reviewCount: 1600, isFeatured: true, isTrending: true, perfumer: 'David Apel', launchYear: 2006, description: 'A luxurious and sensual fragrance with rich dark notes — Tom Ford\'s iconic debut fragrance.', imageUrl: img('Oriental', 3) },
  { name: 'Oud Wood', brand: 'Tom Ford', olfactoryFamily: 'Woody', gender: 'unisex', topNotes: ['Rosewood', 'Cardamom', 'Chinese Pepper'], middleNotes: ['Oud', 'Sandalwood', 'Vetiver'], baseNotes: ['Tonka Bean', 'Amber', 'Vanilla'], price: 24500, longevity: 'eternal', sillage: 'strong', season: ['fall', 'winter'], concentration: 'EDP', rating: 4.8, reviewCount: 1800, isFeatured: true, isTrending: true, perfumer: 'Richard Herpin', launchYear: 2007, description: 'Rare oud wood is smoothed and refined into an ultra-luxurious yet accessible fragrance.', imageUrl: img('Woody', 3) },
  { name: 'Tobacco Vanille', brand: 'Tom Ford', olfactoryFamily: 'Oriental', gender: 'unisex', topNotes: ['Tobacco Leaf', 'Spices'], middleNotes: ['Tobacco Blossom', 'Jasmine', 'Ginger'], baseNotes: ['Vanilla', 'Cocoa', 'Dried Fruits', 'Wood'], price: 22000, longevity: 'eternal', sillage: 'enormous', season: ['fall', 'winter'], concentration: 'EDP', rating: 4.8, reviewCount: 2200, isFeatured: true, isTrending: true, launchYear: 2007, description: 'The ultimate indulgence — sweet tobacco meets rich vanilla in a cozy, addictive embrace.', imageUrl: img('Oriental', 0) },
  { name: 'Lost Cherry', brand: 'Tom Ford', olfactoryFamily: 'Oriental', gender: 'unisex', topNotes: ['Cherry', 'Bitter Almond', 'Sour Cherry'], middleNotes: ['Turkish Rose', 'Jasmine Sambac', 'Myrrh'], baseNotes: ['Sandalwood', 'Vetiver', 'Tonka Bean', 'Benzyl Benzoate'], price: 26000, longevity: 'long_lasting', sillage: 'strong', season: ['fall', 'winter'], concentration: 'EDP', rating: 4.7, reviewCount: 1400, isFeatured: false, isTrending: true, launchYear: 2018, description: 'Intoxicating and indulgent — a heady swirl of succulent cherry meets bittersweet almond.', imageUrl: img('Oriental', 1) },
  { name: 'Neroli Portofino', brand: 'Tom Ford', olfactoryFamily: 'Fresh', gender: 'unisex', topNotes: ['Neroli', 'Bergamot', 'Mandarin Orange', 'Lemon', 'Myrtle'], middleNotes: ['Pittosporum', 'Rose Water', 'Jasmine', 'Lavender'], baseNotes: ['Amber', 'Oakmoss', 'Angelica Root'], price: 23000, longevity: 'moderate', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDP', rating: 4.6, reviewCount: 1100, isFeatured: false, isTrending: false, launchYear: 2011, description: 'The feeling of an Italian Riviera breeze — sun-drenched, citrusy, and infinitely refreshing.', imageUrl: img('Fresh', 0) },
  { name: 'Tuscan Leather', brand: 'Tom Ford', olfactoryFamily: 'Woody', gender: 'unisex', topNotes: ['Raspberry', 'Thyme', 'Saffron'], middleNotes: ['Jasmine', 'Woody Notes'], baseNotes: ['Leather', 'Suede', 'Amber', 'Musk'], price: 24500, longevity: 'long_lasting', sillage: 'strong', season: ['fall', 'winter'], concentration: 'EDP', rating: 4.7, reviewCount: 1300, isFeatured: false, isTrending: false, launchYear: 2007, description: 'Inspired by Florentine tanning houses — a tribute to Italian leather craftsmanship.', imageUrl: img('Woody', 0) },

  // GUCCI
  { name: 'Bloom', brand: 'Gucci', olfactoryFamily: 'Floral', gender: 'feminine', topNotes: ['Rangoon Creeper'], middleNotes: ['Jasmine', 'Tuberose', 'Rose'], baseNotes: ['Sandalwood', 'Musk'], price: 11500, longevity: 'long_lasting', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDP', rating: 4.5, reviewCount: 1200, isFeatured: false, isTrending: true, perfumer: 'Alberto Morillas', launchYear: 2017, description: 'A rich, white floral bouquet that grows with the wearer — lush, abundant and generous.', imageUrl: img('Floral', 2) },
  { name: 'Guilty Pour Homme', brand: 'Gucci', olfactoryFamily: 'Aromatic', gender: 'masculine', topNotes: ['Lemon', 'Lavender', 'Pink Pepper'], middleNotes: ['Cedar', 'Orange Blossom'], baseNotes: ['Patchouli', 'Vetiver', 'Amber'], price: 10200, longevity: 'moderate', sillage: 'moderate', season: ['fall'], concentration: 'EDT', rating: 4.3, reviewCount: 950, isFeatured: false, isTrending: false, launchYear: 2011, imageUrl: img('Aromatic', 2) },
  { name: "Mémoire d'une Odeur", brand: 'Gucci', olfactoryFamily: 'Floral', gender: 'unisex', topNotes: ['Chamomile', 'Musk', 'Jasmine', 'Indian Coral Jasmine'], middleNotes: ['Cedarwood', 'Sandalwood'], baseNotes: ['Vanilla', 'Cashmeran'], price: 13800, longevity: 'long_lasting', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDP', rating: 4.4, reviewCount: 800, isFeatured: false, isTrending: false, launchYear: 2019, imageUrl: img('Floral', 3) },

  // ARMANI
  { name: 'Acqua di Giò', brand: 'Giorgio Armani', olfactoryFamily: 'Aquatic', gender: 'masculine', topNotes: ['Bergamot', 'Lime', 'Jasmine', 'Neroli', 'Green Tangerine', 'Rosemary'], middleNotes: ['Rock Rose', 'Hyacinth', 'Cyclamen', 'Persimmon'], baseNotes: ['Musk', 'Cedar', 'Oakmoss', 'Amber'], price: 9500, longevity: 'moderate', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDT', rating: 4.6, reviewCount: 2100, isFeatured: true, isTrending: false, perfumer: 'Alberto Morillas', launchYear: 1996, description: 'Inspired by the water, earth and sun of Pantelleria — the archetype of fresh aquatic masculinity.', imageUrl: img('Aquatic', 0) },
  { name: 'Sì EDP', brand: 'Giorgio Armani', olfactoryFamily: 'Chypre', gender: 'feminine', topNotes: ['Blackcurrant Nectar', 'Bergamot'], middleNotes: ['Rose', 'Freesia', 'Jasmine'], baseNotes: ['Patchouli', 'Ambroxan', 'Musks', 'Vanilla'], price: 11800, longevity: 'long_lasting', sillage: 'moderate', season: ['spring', 'fall'], concentration: 'EDP', rating: 4.5, reviewCount: 1400, isFeatured: false, isTrending: true, launchYear: 2013, description: 'A modern chypre, decisive yet delicate — for the woman who says yes to life.', imageUrl: img('Chypre', 1) },
  { name: 'Armani Code', brand: 'Giorgio Armani', olfactoryFamily: 'Oriental', gender: 'masculine', topNotes: ['Bergamot', 'Star Anise', 'Lemon'], middleNotes: ['Guaiac Wood', 'Orange Blossom'], baseNotes: ['Tobacco', 'Leather', 'Tonka Bean', 'Vanilla'], price: 10500, longevity: 'long_lasting', sillage: 'strong', season: ['fall', 'winter'], concentration: 'EDT', rating: 4.5, reviewCount: 1300, isFeatured: false, isTrending: false, launchYear: 2004, description: 'A seductive and sensual oriental fragrance — the secret code to elegance.', imageUrl: img('Oriental', 2) },
  { name: 'Stronger with You', brand: 'Giorgio Armani', olfactoryFamily: 'Oriental', gender: 'masculine', topNotes: ['Pink Pepper', 'Sage', 'Violet Leaf'], middleNotes: ['Chestnut', 'Iris', 'Lavender'], baseNotes: ['Vanilla', 'Amberwood', 'Cashmere Wood', 'Milky Notes'], price: 10900, longevity: 'long_lasting', sillage: 'strong', season: ['fall', 'winter'], concentration: 'EDT', rating: 4.6, reviewCount: 1100, isFeatured: false, isTrending: true, launchYear: 2017, imageUrl: img('Oriental', 3) },

  // PACO RABANNE
  { name: '1 Million', brand: 'Paco Rabanne', olfactoryFamily: 'Oriental', gender: 'masculine', topNotes: ['Grapefruit', 'Mint', 'Blood Mandarin'], middleNotes: ['Cinnamon', 'Spices', 'Rose'], baseNotes: ['Leather', 'Wood', 'White Amber', 'Patchouli', 'Blond Wood'], price: 9800, longevity: 'long_lasting', sillage: 'strong', season: ['fall', 'winter'], concentration: 'EDT', rating: 4.6, reviewCount: 1900, isFeatured: true, isTrending: true, perfumer: 'Christophe Raynaud', launchYear: 2008, description: 'A bold, dazzling, attention-grabbing fragrance worth its weight in gold.', imageUrl: img('Oriental', 0) },
  { name: 'Lady Million', brand: 'Paco Rabanne', olfactoryFamily: 'Floral', gender: 'feminine', topNotes: ['Raspberry', 'Neroli', 'Grapefruit'], middleNotes: ['Orange Blossom', 'Arabian Jasmine', 'Rose'], baseNotes: ['Honey', 'Patchouli', 'Amber'], price: 10200, longevity: 'long_lasting', sillage: 'strong', season: ['spring', 'fall'], concentration: 'EDT', rating: 4.5, reviewCount: 1600, isFeatured: false, isTrending: true, launchYear: 2010, description: 'The feminine counterpart to 1 Million — glamorous, lucky, and unforgettably powerful.', imageUrl: img('Floral', 0) },
  { name: 'Invictus', brand: 'Paco Rabanne', olfactoryFamily: 'Aquatic', gender: 'masculine', topNotes: ['Grapefruit', 'Marine Accord', 'Mandarin Orange'], middleNotes: ['Jasmine', 'Bay Laurel', 'Hedione'], baseNotes: ['Oakmoss', 'Ambergris', 'Guaiac Wood'], price: 9500, longevity: 'moderate', sillage: 'strong', season: ['spring', 'summer'], concentration: 'EDT', rating: 4.5, reviewCount: 1700, isFeatured: false, isTrending: true, launchYear: 2013, description: 'Aquatic, woody, and intensely masculine — born for those who defy convention.', imageUrl: img('Aquatic', 1) },
  { name: 'Olympéa', brand: 'Paco Rabanne', olfactoryFamily: 'Oriental', gender: 'feminine', topNotes: ['Green Mandarin', 'Fresh Ginger'], middleNotes: ['Water Jasmine', 'Salted Vanilla'], baseNotes: ['Cashmere Wood', 'White Amber', 'Sandalwood'], price: 9800, longevity: 'long_lasting', sillage: 'strong', season: ['spring', 'summer'], concentration: 'EDP', rating: 4.6, reviewCount: 1400, isFeatured: false, isTrending: false, launchYear: 2015, imageUrl: img('Oriental', 1) },

  // THIERRY MUGLER
  { name: 'Alien', brand: 'Thierry Mugler', olfactoryFamily: 'Floral', gender: 'feminine', topNotes: ['Jasmine', 'Woody Notes'], middleNotes: ['Jasmine Sambac', 'Cashmeran'], baseNotes: ['White Amber', 'Woody Notes', 'Musk'], price: 11500, longevity: 'eternal', sillage: 'enormous', season: ['fall', 'winter'], concentration: 'EDP', rating: 4.7, reviewCount: 1800, isFeatured: true, isTrending: false, perfumer: 'Laurent Bruyère', launchYear: 2005, description: 'An otherworldly floral — Alien is hypnotic, magnetic, and impossible to ignore.', imageUrl: img('Floral', 3) },
  { name: 'Angel', brand: 'Thierry Mugler', olfactoryFamily: 'Gourmand', gender: 'feminine', topNotes: ['Melon', 'Coconut', 'Mandarin Orange', 'Bergamot', 'Cotton Candy'], middleNotes: ['Honey', 'Apricot', 'Blackberry', 'Jasmine', 'Lily of the Valley', 'Orchid'], baseNotes: ['Sandalwood', 'Amber', 'Patchouli', 'Dark Chocolate', 'Vanilla', 'Caramel', 'Musk'], price: 10800, longevity: 'eternal', sillage: 'enormous', season: ['fall', 'winter'], concentration: 'EDP', rating: 4.6, reviewCount: 2000, isFeatured: true, isTrending: false, launchYear: 1992, description: 'The original gourmand fragrance — a celestial encounter of chocolate, patchouli, and vanilla.', imageUrl: img('Gourmand', 0) },

  // CREED
  { name: 'Aventus', brand: 'Creed', olfactoryFamily: 'Chypre', gender: 'masculine', topNotes: ['Blackcurrant', 'Apple', 'French Calabrian Bergamot', 'Pink Berries'], middleNotes: ['Jasmine', 'Rose', 'Patchouli', 'Moroccan Jasmine'], baseNotes: ['Musk', 'Oakmoss', 'Ambergris', 'Vanille'], price: 35000, longevity: 'long_lasting', sillage: 'strong', season: ['spring', 'summer', 'fall'], concentration: 'EDP', rating: 4.9, reviewCount: 3200, isFeatured: true, isTrending: true, perfumer: 'Olivier Creed', launchYear: 2010, description: 'Celebrated globally, Aventus is a smoky, fruity, and iconic Creed masterpiece.', imageUrl: img('Chypre', 2) },
  { name: 'Green Irish Tweed', brand: 'Creed', olfactoryFamily: 'Aromatic', gender: 'masculine', topNotes: ['Lemon Verbena', 'Iris', 'Violet Leaves'], middleNotes: ['Sandalwood', 'Ambergris'], baseNotes: ['Cashmere', 'Sandalwood'], price: 30000, longevity: 'long_lasting', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDP', rating: 4.8, reviewCount: 2100, isFeatured: false, isTrending: false, launchYear: 1985, description: 'A fresh, classic Irish moss scent — green, crisp, and timeless.', imageUrl: img('Aromatic', 3) },
  { name: 'Silver Mountain Water', brand: 'Creed', olfactoryFamily: 'Fresh', gender: 'unisex', topNotes: ['Bergamot', 'Mandarin Orange', 'Green Tea'], middleNotes: ['Blackcurrant', 'Peach'], baseNotes: ['Musk', 'Sandalwood', 'Galbanum'], price: 29000, longevity: 'moderate', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDP', rating: 4.7, reviewCount: 1800, isFeatured: false, isTrending: false, launchYear: 1995, imageUrl: img('Fresh', 1) },

  // JO MALONE LONDON
  { name: 'Wood Sage & Sea Salt', brand: 'Jo Malone London', olfactoryFamily: 'Aromatic', gender: 'unisex', topNotes: ['Ambrette Seeds', 'Sea Notes'], middleNotes: ['Sage'], baseNotes: ['Driftwood', 'Musk', 'Vetiver'], price: 13500, longevity: 'moderate', sillage: 'intimate', season: ['spring', 'summer'], concentration: 'Cologne', rating: 4.6, reviewCount: 1400, isFeatured: false, isTrending: true, launchYear: 2014, description: 'Rugged and natural — the scent of wind-swept coasts and sea-drenched air.', imageUrl: img('Aromatic', 0) },
  { name: 'Peony & Blush Suede', brand: 'Jo Malone London', olfactoryFamily: 'Floral', gender: 'feminine', topNotes: ['Red Apple'], middleNotes: ['Peony', 'Jasmine', 'Rose'], baseNotes: ['Suede', 'Gilded Woods'], price: 14800, longevity: 'moderate', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'Cologne', rating: 4.6, reviewCount: 1200, isFeatured: false, isTrending: false, launchYear: 2013, description: 'Opulent peonies crushed with the sensual touch of blush suede — utterly romantic.', imageUrl: img('Floral', 1) },
  { name: 'English Pear & Freesia', brand: 'Jo Malone London', olfactoryFamily: 'Floral', gender: 'unisex', topNotes: ['Pear Sorbet', 'Melon'], middleNotes: ['White Freesia', 'Rhubarb', 'White Rose'], baseNotes: ['Amber', 'Patchouli', 'Benzoin'], price: 13500, longevity: 'moderate', sillage: 'moderate', season: ['fall'], concentration: 'Cologne', rating: 4.5, reviewCount: 1100, isFeatured: false, isTrending: false, launchYear: 2010, imageUrl: img('Floral', 2) },
  { name: 'Lime Basil & Mandarin', brand: 'Jo Malone London', olfactoryFamily: 'Citrus', gender: 'unisex', topNotes: ['Lime', 'Basil', 'Orange'], middleNotes: ['White Thyme', 'Lily of the Valley'], baseNotes: ['Amber', 'Vetiver'], price: 12900, longevity: 'weak', sillage: 'intimate', season: ['spring', 'summer'], concentration: 'Cologne', rating: 4.4, reviewCount: 950, isFeatured: false, isTrending: false, launchYear: 1999, imageUrl: img('Citrus', 0) },

  // LE LABO
  { name: 'Santal 33', brand: 'Le Labo', olfactoryFamily: 'Woody', gender: 'unisex', topNotes: ['Cardamom', 'Iris', 'Violet'], middleNotes: ['Ambrox', 'Papyrus', 'Cedarwood'], baseNotes: ['Sandalwood', 'Leather', 'Musk', 'Amber'], price: 22000, longevity: 'long_lasting', sillage: 'moderate', season: ['fall', 'winter', 'spring'], concentration: 'EDP', rating: 4.7, reviewCount: 2800, isFeatured: true, isTrending: true, perfumer: 'Frank Voelkl', launchYear: 2011, description: 'Arguably the most recognizable niche fragrance of the 21st century — smoky, woody, and addictive.', imageUrl: img('Woody', 2) },
  { name: 'Rose 31', brand: 'Le Labo', olfactoryFamily: 'Woody', gender: 'unisex', topNotes: ['Rose', 'Cumin', 'Ras el Hanout'], middleNotes: ['Papyrus', 'Olibanum'], baseNotes: ['Musk', 'Cedar', 'Vetiver', 'Cistus'], price: 21000, longevity: 'long_lasting', sillage: 'moderate', season: ['spring', 'fall'], concentration: 'EDP', rating: 4.6, reviewCount: 1600, isFeatured: false, isTrending: false, launchYear: 2006, description: 'A rose unlike any other — dry, earthy, and resolutely masculine despite its floral heart.', imageUrl: img('Woody', 3) },
  { name: 'Bergamote 22', brand: 'Le Labo', olfactoryFamily: 'Citrus', gender: 'unisex', topNotes: ['Bergamot', 'Grapefruit', 'Petitgrain', 'Neroli'], middleNotes: ['Musk', 'Amber'], baseNotes: ['Vetiver', 'Cedar'], price: 19500, longevity: 'moderate', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDP', rating: 4.5, reviewCount: 1200, isFeatured: false, isTrending: true, launchYear: 2006, imageUrl: img('Citrus', 1) },
  { name: 'Thé Noir 29', brand: 'Le Labo', olfactoryFamily: 'Aromatic', gender: 'unisex', topNotes: ['Black Tea', 'Bergamot', 'Laurel Leaf'], middleNotes: ['Bay Leaf', 'Vetiver', 'Papyrus'], baseNotes: ['Musk', 'Cistus Labdanum'], price: 20000, longevity: 'long_lasting', sillage: 'moderate', season: ['fall', 'winter'], concentration: 'EDP', rating: 4.6, reviewCount: 1400, isFeatured: false, isTrending: false, launchYear: 2006, description: 'A smoky, sophisticated black tea scent that blurs the line between masculine and feminine.', imageUrl: img('Aromatic', 1) },

  // MAISON MARGIELA REPLICA
  { name: 'Replica By the Fireplace', brand: 'Maison Margiela', olfactoryFamily: 'Woody', gender: 'unisex', topNotes: ['Pink Pepper', 'Orange', 'Clove'], middleNotes: ['Guaiac Wood', 'Chestnut'], baseNotes: ['Benzyl Benzoate', 'Cashmeran', 'Vanilla', 'Musk'], price: 18500, longevity: 'long_lasting', sillage: 'moderate', season: ['fall', 'winter'], concentration: 'EDT', rating: 4.7, reviewCount: 1900, isFeatured: true, isTrending: true, launchYear: 2015, description: 'The warmth of smoldering embers, the crackle of flames — a cozy fireside in a bottle.', imageUrl: img('Woody', 1) },
  { name: 'Replica Beach Walk', brand: 'Maison Margiela', olfactoryFamily: 'Citrus', gender: 'unisex', topNotes: ['Bergamot', 'Lemon', 'Pink Berries'], middleNotes: ['Coconut', 'Iris'], baseNotes: ['Musk', 'Sandalwood', 'Benzoin'], price: 17500, longevity: 'moderate', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDT', rating: 4.5, reviewCount: 1500, isFeatured: false, isTrending: true, launchYear: 2015, description: 'A sun-soaked afternoon on the beach — carefree, warm, and effortlessly beautiful.', imageUrl: img('Citrus', 2) },
  { name: 'Replica Flower Market', brand: 'Maison Margiela', olfactoryFamily: 'Floral', gender: 'unisex', topNotes: ['Peony', 'Bergamot', 'Lemon'], middleNotes: ['Rose', 'Freesia', 'Magnolia'], baseNotes: ['Musk', 'White Cedarwood'], price: 17500, longevity: 'moderate', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDT', rating: 4.4, reviewCount: 1100, isFeatured: false, isTrending: false, launchYear: 2019, imageUrl: img('Floral', 0) },
  { name: 'Replica Jazz Club', brand: 'Maison Margiela', olfactoryFamily: 'Oriental', gender: 'masculine', topNotes: ['Lemon', 'Pink Pepper', 'Musk'], middleNotes: ['Clary Sage', 'Neroli'], baseNotes: ['Rum', 'Tobacco', 'Vanilla', 'Vetiver'], price: 17500, longevity: 'long_lasting', sillage: 'moderate', season: ['fall', 'winter'], concentration: 'EDT', rating: 4.6, reviewCount: 1700, isFeatured: false, isTrending: true, launchYear: 2013, description: 'Late nights, cigarette smoke, and the warm glow of a jazz bar — captured in a bottle.', imageUrl: img('Oriental', 2) },

  // PARFUMS DE MARLY
  { name: 'Layton', brand: 'Parfums de Marly', olfactoryFamily: 'Oriental', gender: 'unisex', topNotes: ['Mint', 'Bergamot', 'Lavender'], middleNotes: ['Ginger', 'Jasmine', 'Apple', 'Geranium', 'Violet'], baseNotes: ['Sandalwood', 'Vanilla', 'Guaiac Wood', 'Cardamom'], price: 28000, longevity: 'long_lasting', sillage: 'strong', season: ['fall', 'winter', 'spring'], concentration: 'EDP', rating: 4.8, reviewCount: 2100, isFeatured: true, isTrending: true, launchYear: 2016, description: 'A magnificent oriental with aristocratic poise — sophisticated, powerful, and irresistible.', imageUrl: img('Oriental', 3) },
  { name: 'Percival', brand: 'Parfums de Marly', olfactoryFamily: 'Floral', gender: 'unisex', topNotes: ['Rhubarb', 'Bergamot'], middleNotes: ['Heliotrope', 'Rose', 'Peach'], baseNotes: ['Sandalwood', 'Musk', 'Vanilla'], price: 25000, longevity: 'long_lasting', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDP', rating: 4.6, reviewCount: 1400, isFeatured: false, isTrending: false, launchYear: 2017, imageUrl: img('Floral', 1) },
  { name: 'Herod', brand: 'Parfums de Marly', olfactoryFamily: 'Oriental', gender: 'masculine', topNotes: ['Cinnamon'], middleNotes: ['Osmanthus', 'Pepper', 'Vanilla'], baseNotes: ['Tobacco', 'Cedarwood', 'Sandalwood', 'Musk'], price: 26000, longevity: 'long_lasting', sillage: 'strong', season: ['fall', 'winter'], concentration: 'EDP', rating: 4.7, reviewCount: 1600, isFeatured: false, isTrending: true, launchYear: 2012, imageUrl: img('Oriental', 0) },
  { name: 'Delina', brand: 'Parfums de Marly', olfactoryFamily: 'Floral', gender: 'feminine', topNotes: ['Rhubarb', 'Turkish Rose', 'Lychee'], middleNotes: ['Peony', 'Jasmine', 'Turkish Rose', 'Lily of the Valley'], baseNotes: ['Cashmeran', 'White Musk', 'Sandalwood', 'Vanilla'], price: 27000, longevity: 'long_lasting', sillage: 'strong', season: ['spring', 'summer'], concentration: 'EDP', rating: 4.8, reviewCount: 1900, isFeatured: true, isTrending: true, launchYear: 2017, description: 'A vision of femininity — rose-soaked, powdery, and undeniably luxurious.', imageUrl: img('Floral', 2) },

  // VIKTOR & ROLF
  { name: 'Flowerbomb', brand: 'Viktor & Rolf', olfactoryFamily: 'Floral', gender: 'feminine', topNotes: ['Bergamot', 'Tea', 'Osmanthus', 'Freesia'], middleNotes: ['Cattleya Orchid', 'Freesia', 'Jasmine', 'Rose'], baseNotes: ['Musk', 'Patchouli', 'Amber'], price: 12500, longevity: 'long_lasting', sillage: 'strong', season: ['fall', 'winter'], concentration: 'EDP', rating: 4.6, reviewCount: 1800, isFeatured: true, isTrending: false, perfumer: 'Olivier Polge', launchYear: 2005, description: 'An explosion of flowers — lush, intense, and unmistakably feminine.', imageUrl: img('Floral', 3) },
  { name: 'Spicebomb', brand: 'Viktor & Rolf', olfactoryFamily: 'Oriental', gender: 'masculine', topNotes: ['Grapefruit', 'Bergamot', 'Pink Pepper'], middleNotes: ['Saffron', 'Cinnamon', 'Paprika', 'Tobacco'], baseNotes: ['Vetiver', 'Leather', 'Elemi'], price: 10800, longevity: 'long_lasting', sillage: 'strong', season: ['fall', 'winter'], concentration: 'EDT', rating: 4.5, reviewCount: 1300, isFeatured: false, isTrending: false, launchYear: 2012, imageUrl: img('Oriental', 1) },

  // VERSACE
  { name: 'Eros', brand: 'Versace', olfactoryFamily: 'Fresh', gender: 'masculine', topNotes: ['Mint', 'Green Apple', 'Italian Lemon'], middleNotes: ['Ambroxan', 'Geranium Flower', 'Sagebrush'], baseNotes: ['Madagascar Vanilla', 'Vetiver', 'Oakmoss', 'Tonka Bean'], price: 9200, longevity: 'long_lasting', sillage: 'strong', season: ['spring', 'summer'], concentration: 'EDT', rating: 4.5, reviewCount: 1700, isFeatured: false, isTrending: true, launchYear: 2012, description: 'Bold, vibrant, and electrifying — the god of love captured in a fragrance.', imageUrl: img('Fresh', 2) },
  { name: 'Crystal Noir', brand: 'Versace', olfactoryFamily: 'Oriental', gender: 'feminine', topNotes: ['Pepper', 'Cardamom', 'Ginger'], middleNotes: ['Gardenia', 'Coconut', 'Wisteria'], baseNotes: ['Sandalwood', 'Amber', 'Musk'], price: 8500, longevity: 'long_lasting', sillage: 'moderate', season: ['fall', 'winter'], concentration: 'EDT', rating: 4.4, reviewCount: 1100, isFeatured: false, isTrending: false, launchYear: 2004, imageUrl: img('Oriental', 2) },
  { name: 'Dylan Blue', brand: 'Versace', olfactoryFamily: 'Aromatic', gender: 'masculine', topNotes: ['Grapefruit', 'Fig Leaves', 'Aqua'], middleNotes: ['Violet Leaf', 'Papyrus Wood', 'Patchouli'], baseNotes: ['Saffron', 'Musk', 'Amberwood', 'Incense'], price: 9000, longevity: 'long_lasting', sillage: 'strong', season: ['spring', 'summer'], concentration: 'EDT', rating: 4.4, reviewCount: 1300, isFeatured: false, isTrending: false, launchYear: 2016, imageUrl: img('Aromatic', 0) },

  // BURBERRY
  { name: 'Her EDP', brand: 'Burberry', olfactoryFamily: 'Floral', gender: 'feminine', topNotes: ['Strawberry', 'Jasmine', 'Violet'], middleNotes: ['Jasmine', 'Peach', 'Plum'], baseNotes: ['Amber', 'Musk', 'Woodsy Notes'], price: 10500, longevity: 'moderate', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDP', rating: 4.3, reviewCount: 1100, isFeatured: false, isTrending: false, launchYear: 2018, imageUrl: img('Floral', 0) },
  { name: 'Mr. Burberry EDP', brand: 'Burberry', olfactoryFamily: 'Woody', gender: 'masculine', topNotes: ['Bergamot', 'Cardamom', 'Sage'], middleNotes: ['Leather', 'Sandalwood', 'Olibanum'], baseNotes: ['Oakmoss', 'Vetiver', 'Cedar'], price: 9800, longevity: 'long_lasting', sillage: 'moderate', season: ['fall', 'winter'], concentration: 'EDP', rating: 4.4, reviewCount: 950, isFeatured: false, isTrending: false, launchYear: 2016, imageUrl: img('Woody', 2) },
  { name: 'Hero EDP', brand: 'Burberry', olfactoryFamily: 'Woody', gender: 'masculine', topNotes: ['Juniper', 'Cedarwood', 'Ambrette Seed'], middleNotes: ['White Suede', 'Red Cedar'], baseNotes: ['Elemi', 'Vetiver'], price: 10200, longevity: 'moderate', sillage: 'moderate', season: ['spring', 'fall'], concentration: 'EDP', rating: 4.3, reviewCount: 850, isFeatured: false, isTrending: false, launchYear: 2021, imageUrl: img('Woody', 3) },

  // DOLCE & GABBANA
  { name: 'Light Blue', brand: 'Dolce & Gabbana', olfactoryFamily: 'Citrus', gender: 'feminine', topNotes: ['Sicilian Lemon', 'Apple', 'Cedar', 'Bellflower'], middleNotes: ['Jasmine', 'White Rose', 'Bamboo'], baseNotes: ['Cedar', 'Musk', 'Amber'], price: 9200, longevity: 'moderate', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDT', rating: 4.6, reviewCount: 2000, isFeatured: false, isTrending: true, launchYear: 2001, description: 'Fresh, sensual, and carefree — Light Blue embodies the Italian Mediterranean joie de vivre.', imageUrl: img('Citrus', 3) },
  { name: 'The One EDP', brand: 'Dolce & Gabbana', olfactoryFamily: 'Oriental', gender: 'feminine', topNotes: ['Lychee', 'Mandarin Orange', 'Bergamot'], middleNotes: ['Peach', 'Lily', 'Muguet'], baseNotes: ['Sandalwood', 'Vanilla', 'Amber', 'Musk'], price: 11500, longevity: 'long_lasting', sillage: 'strong', season: ['fall', 'winter'], concentration: 'EDP', rating: 4.5, reviewCount: 1500, isFeatured: false, isTrending: false, launchYear: 2006, imageUrl: img('Oriental', 3) },

  // HERMÈS
  { name: "Terre d'Hermès", brand: 'Hermès', olfactoryFamily: 'Woody', gender: 'masculine', topNotes: ['Orange', 'Grapefruit'], middleNotes: ['Pepper', 'Pelargonium', 'Petitgrain', 'Flint'], baseNotes: ['Vetiver', 'Benzoin', 'Cedar'], price: 13500, longevity: 'long_lasting', sillage: 'moderate', season: ['spring', 'fall'], concentration: 'EDT', rating: 4.7, reviewCount: 1800, isFeatured: false, isTrending: false, perfumer: 'Jean-Claude Ellena', launchYear: 2006, description: 'A dialogue between sky and earth — mineral, woody, and profoundly masculine.', imageUrl: img('Woody', 0) },
  { name: "Jour d'Hermès", brand: 'Hermès', olfactoryFamily: 'Floral', gender: 'feminine', topNotes: ['Grapefruit', 'Cassis', 'Rhubarb'], middleNotes: ['Jasmine', 'White Flowers'], baseNotes: ['White Musk', 'Cedarwood'], price: 12500, longevity: 'moderate', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDP', rating: 4.4, reviewCount: 1100, isFeatured: false, isTrending: false, launchYear: 2012, imageUrl: img('Floral', 2) },

  // LANCÔME
  { name: 'La Vie Est Belle', brand: 'Lancôme', olfactoryFamily: 'Gourmand', gender: 'feminine', topNotes: ['Blackcurrant', 'Pear'], middleNotes: ['Iris', 'Jasmine', 'Orange Blossom'], baseNotes: ['Praline', 'Sandalwood', 'Vanilla', 'Patchouli', 'Musk'], price: 11800, longevity: 'long_lasting', sillage: 'strong', season: ['fall', 'winter'], concentration: 'EDP', rating: 4.6, reviewCount: 1900, isFeatured: true, isTrending: true, perfumer: 'Dominique Ropion', launchYear: 2012, description: 'Life is beautiful when you choose your own path — a sweet, iris-kissed declaration of happiness.', imageUrl: img('Gourmand', 1) },
  { name: 'Idôle', brand: 'Lancôme', olfactoryFamily: 'Floral', gender: 'feminine', topNotes: ['Bergamot', 'Pear'], middleNotes: ['Rose', 'Jasmine'], baseNotes: ['White Musk'], price: 10200, longevity: 'moderate', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDP', rating: 4.3, reviewCount: 900, isFeatured: false, isTrending: false, launchYear: 2019, imageUrl: img('Floral', 1) },

  // INITIO
  { name: 'Oud for Greatness', brand: 'Initio Parfums Privés', olfactoryFamily: 'Oriental', gender: 'unisex', topNotes: ['Cinnamon', 'Pink Pepper'], middleNotes: ['Oud', 'Patchouli'], baseNotes: ['Ambroxan', 'Papyrus', 'Vetiver', 'Gray Amber'], price: 32000, longevity: 'eternal', sillage: 'enormous', season: ['fall', 'winter'], concentration: 'EDP', rating: 4.8, reviewCount: 1600, isFeatured: true, isTrending: true, launchYear: 2018, description: 'A grand oud statement of power and supremacy — smoky, opulent, and unforgettable.', imageUrl: img('Oriental', 0) },
  { name: 'Atomic Rose', brand: 'Initio Parfums Privés', olfactoryFamily: 'Floral', gender: 'unisex', topNotes: ['Bulgarian Rose'], middleNotes: ['Ambroxan', 'Musk', 'Cedarwood'], baseNotes: ['Patchouli', 'Hedione', 'Orris Root'], price: 29500, longevity: 'long_lasting', sillage: 'strong', season: ['spring', 'fall'], concentration: 'EDP', rating: 4.6, reviewCount: 1200, isFeatured: false, isTrending: true, launchYear: 2019, imageUrl: img('Floral', 3) },
  { name: 'Black Gold Project', brand: 'Initio Parfums Privés', olfactoryFamily: 'Oriental', gender: 'unisex', topNotes: ['Pepper', 'Bergamot', 'Lemon'], middleNotes: ['Oud', 'Rose', 'Labdanum'], baseNotes: ['Vetiver', 'Sandalwood', 'Castoreum', 'Musk'], price: 34000, longevity: 'eternal', sillage: 'enormous', season: ['fall', 'winter'], concentration: 'EDP', rating: 4.7, reviewCount: 1400, isFeatured: false, isTrending: false, launchYear: 2019, imageUrl: img('Oriental', 1) },

  // DIPTYQUE
  { name: 'Philosykos', brand: 'Diptyque', olfactoryFamily: 'Woody', gender: 'unisex', topNotes: ['Fig Leaf', 'Fig Tree Wood', 'Green Leaves'], middleNotes: ['Fig'], baseNotes: ['Cedar', 'White Musk'], price: 19500, longevity: 'moderate', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDT', rating: 4.6, reviewCount: 1500, isFeatured: false, isTrending: false, launchYear: 1996, description: 'The quintessential fig fragrance — green, milky, and fresh from the tree.', imageUrl: img('Woody', 1) },
  { name: 'Tam Dao', brand: 'Diptyque', olfactoryFamily: 'Woody', gender: 'unisex', topNotes: ['Cypress', 'Rosewood'], middleNotes: ['Musk', 'Ambrette'], baseNotes: ['Sandalwood', 'White Cedar', 'Ebony'], price: 18500, longevity: 'long_lasting', sillage: 'moderate', season: ['fall', 'winter'], concentration: 'EDT', rating: 4.5, reviewCount: 1200, isFeatured: false, isTrending: false, launchYear: 2003, imageUrl: img('Woody', 2) },

  // ISSEY MIYAKE
  { name: "L'Eau d'Issey", brand: 'Issey Miyake', olfactoryFamily: 'Aquatic', gender: 'feminine', topNotes: ['Cyclamen', 'Rose', 'Peony', 'Melon', 'Calone'], middleNotes: ['Lily', 'Carnation', 'White Peony', 'Freesia'], baseNotes: ['Cedarwood', 'Amber', 'Musk'], price: 7800, longevity: 'moderate', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDT', rating: 4.5, reviewCount: 1600, isFeatured: false, isTrending: false, launchYear: 1992, description: 'Clean, fresh, and beautifully watery — the aquatic floral that defined a generation.', imageUrl: img('Aquatic', 2) },
  { name: "Nuit d'Issey", brand: 'Issey Miyake', olfactoryFamily: 'Woody', gender: 'masculine', topNotes: ['Juniper', 'Vetiver', 'Cardamom', 'Anis'], middleNotes: ['Virginia Cedar', 'Leather'], baseNotes: ['Tonka Bean', 'White Musk', 'Patchouli'], price: 8200, longevity: 'long_lasting', sillage: 'moderate', season: ['fall', 'winter'], concentration: 'EDT', rating: 4.4, reviewCount: 1000, isFeatured: false, isTrending: false, launchYear: 2014, imageUrl: img('Woody', 3) },

  // CALVIN KLEIN
  { name: 'CK One', brand: 'Calvin Klein', olfactoryFamily: 'Citrus', gender: 'unisex', topNotes: ['Pineapple', 'Mandarin Orange', 'Bergamot', 'Papaya', 'Lemon', 'Cardamom'], middleNotes: ['Violet', 'Rose', 'Jasmine', 'Lily of the Valley', 'Nutmeg'], baseNotes: ['Amber', 'Sandalwood', 'Musk', 'Cedar', 'Oakmoss'], price: 5500, longevity: 'weak', sillage: 'intimate', season: ['spring', 'summer'], concentration: 'EDT', rating: 4.3, reviewCount: 2200, isFeatured: false, isTrending: false, launchYear: 1994, description: 'The original unisex fragrance that broke every rule — still effortlessly cool after 30 years.', imageUrl: img('Citrus', 0) },
  { name: 'Eternity', brand: 'Calvin Klein', olfactoryFamily: 'Floral', gender: 'feminine', topNotes: ['Freesia', 'Marigold', 'Sage', 'Green Mandarin'], middleNotes: ['Lily of the Valley', 'White Lily', 'Carnation', 'Violet', 'Rose', 'Narcissus'], baseNotes: ['Sandalwood', 'Amber', 'Vetiver', 'Musk'], price: 7200, longevity: 'moderate', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDP', rating: 4.3, reviewCount: 1400, isFeatured: false, isTrending: false, launchYear: 1988, imageUrl: img('Floral', 0) },

  // XERJOFF
  { name: 'Naxos', brand: 'Xerjoff', olfactoryFamily: 'Oriental', gender: 'unisex', topNotes: ['Bergamot', 'Lemon'], middleNotes: ['Jasmine', 'Iris', 'Cinnamon', 'Lavender'], baseNotes: ['Tonka Bean', 'Vanilla', 'Honey', 'Tobacco', 'Musk'], price: 42000, longevity: 'eternal', sillage: 'enormous', season: ['fall', 'winter'], concentration: 'EDP', rating: 4.9, reviewCount: 1800, isFeatured: true, isTrending: true, launchYear: 2016, description: 'A masterpiece of Mediterranean opulence — smoky honey tobacco wrapped in silken vanilla.', imageUrl: img('Oriental', 2) },
  { name: '40 Knots', brand: 'Xerjoff', olfactoryFamily: 'Aquatic', gender: 'unisex', topNotes: ['Bergamot', 'Mandarin Orange'], middleNotes: ['Papyrus', 'Water Lily', 'Labdanum'], baseNotes: ['Sandalwood', 'Musk', 'Beeswax'], price: 35000, longevity: 'long_lasting', sillage: 'moderate', season: ['spring', 'summer'], concentration: 'EDP', rating: 4.7, reviewCount: 1100, isFeatured: false, isTrending: false, launchYear: 2014, imageUrl: img('Aquatic', 3) },
]

// ── Note Pools ────────────────────────────────────────────────────────────────
const NOTE_POOLS = {
  top: ['Bergamot', 'Lemon', 'Grapefruit', 'Mandarin Orange', 'Lime', 'Orange', 'Blackcurrant', 'Raspberry', 'Strawberry', 'Peach', 'Pear', 'Apple', 'Mango', 'Pink Pepper', 'Black Pepper', 'Cardamom', 'Saffron', 'Ginger', 'Mint', 'Basil', 'Lavender', 'Neroli', 'Petitgrain', 'Aldehydes', 'Sea Notes', 'Green Notes', 'Rhubarb', 'Violet Leaf', 'Freesia', 'Calone'],
  middle: ['Rose', 'Jasmine', 'Iris', 'Violet', 'Ylang Ylang', 'Lily of the Valley', 'Peony', 'Tuberose', 'Geranium', 'Orchid', 'Osmanthus', 'Magnolia', 'Neroli', 'Orange Blossom', 'Vetiver', 'Cedar', 'Sandalwood', 'Patchouli', 'Guaiac Wood', 'Leather', 'Tobacco', 'Cinnamon', 'Nutmeg', 'Clove', 'Amber', 'Labdanum', 'Sage', 'Lavender', 'Heliotrope', 'Cashmere'],
  base: ['Musk', 'Amber', 'Patchouli', 'Vetiver', 'Sandalwood', 'Cedarwood', 'Oakmoss', 'Benzoin', 'Vanilla', 'Tonka Bean', 'Oud', 'Ambergris', 'Ambroxan', 'Cashmeran', 'Civet', 'Leather', 'Incense', 'Myrrh', 'Frankincense', 'Coumarin', 'White Musk', 'Dark Chocolate', 'Caramel', 'Honey', 'Beeswax', 'Tobacco Leaf'],
}

const BRANDS_GEN = ['Acqua di Parma', 'Byredo', 'Juliette Has a Gun', 'Commodity', 'Maison Louis Marie', 'Boy Smells', 'Memo Paris', 'Nishane', 'Tiziana Terenzi', 'Jovoy', 'Orto Parisi', 'Zoologist', 'DS & Durga', 'Imaginary Authors', 'Vilhelm Parfumerie', 'Parks & Hacker', 'Aedes de Venustas', 'Olympic Orchids', 'Kilian', 'Francis Kurkdjian', 'Atelier Cologne', 'Olfactive Studio', 'Nose Perfumes', 'Under My Skin', 'Lush', 'Hugo Boss', 'Davidoff', 'Kenzo', 'Bvlgari', 'Mont Blanc', 'Abercrombie & Fitch', 'American Eagle', 'Old Spice', 'Fogg', 'Engage', 'Park Avenue', 'Brut', 'Axe', 'Wild Stone', 'Bella Vita', 'Forest Essentials', 'Bombay Perfumery', 'Naso Profumi', 'Nemat', 'House of Oud', 'Lattafa', 'Al Haramain', 'Swiss Arabian', 'Rasasi', 'Armaf']

const FAMILIES = ['Woody', 'Floral', 'Oriental', 'Fresh', 'Aromatic', 'Citrus', 'Fougère', 'Chypre', 'Gourmand', 'Aquatic']
const GENDERS = ['masculine', 'feminine', 'unisex']
const LONGEVITIES = ['weak', 'moderate', 'long_lasting', 'eternal']
const SILLAGES = ['intimate', 'moderate', 'strong', 'enormous']
const SEASONS = ['spring', 'summer', 'fall', 'winter']
const CONCENTRATIONS = ['EDT', 'EDP', 'Parfum', 'Cologne', 'EDC']

function pick(arr, n = 1, seed = 0) {
  const result = []
  for (let i = 0; i < n; i++) result.push(arr[(seed + i * 7) % arr.length])
  return [...new Set(result)].slice(0, n)
}

function genPerfume(i) {
  const family = FAMILIES[i % FAMILIES.length]
  const gender = GENDERS[i % GENDERS.length]
  const brandIdx = (i * 3) % BRANDS_GEN.length
  const brand = BRANDS_GEN[brandIdx]
  const longevity = LONGEVITIES[(i + 1) % LONGEVITIES.length]
  const sillage = SILLAGES[i % SILLAGES.length]
  const conc = CONCENTRATIONS[i % CONCENTRATIONS.length]
  const imgArr = IMAGES[family] || IMAGES.Fresh
  const imageUrl = imgArr[i % imgArr.length]

  const topN = pick(NOTE_POOLS.top, 2 + (i % 3), i)
  const midN = pick(NOTE_POOLS.middle, 2 + (i % 3), i + 11)
  const baseN = pick(NOTE_POOLS.base, 2 + (i % 2), i + 23)

  const priceTable = {
    Woody: 4500, Floral: 3800, Oriental: 6200, Fresh: 2900,
    Aromatic: 3200, Citrus: 2600, Fougère: 3500, Chypre: 5800, Gourmand: 4200, Aquatic: 2800
  }
  const basePrice = priceTable[family] || 3500
  const price = Math.round((basePrice + (i * 137) % 8000) / 100) * 100

  const adjectives = [
    'Velvet', 'Midnight', 'Golden', 'Crystal', 'Shadow', 'Ivory', 'Onyx', 'Silk', 'Ember', 'Pearl',
    'Cobalt', 'Amber', 'Obsidian', 'Crimson', 'Azure', 'Sage', 'Dusk', 'Dawn', 'Noir', 'Blanc',
    'Scarlet', 'Indigo', 'Mystic', 'Ancient', 'Wild', 'Sacred', 'Eternal', 'Serene', 'Radiant', 'Opaque',
    'Silver', 'Bronze', 'Russet', 'Smoky', 'Icy', 'Blazing', 'Dusty', 'Earthy', 'Flaming', 'Frosty',
    'Gilded', 'Hazy', 'Lavish', 'Lush', 'Muted', 'Pale', 'Rich', 'Sheer', 'Vivid', 'Warm',
    'Bitter', 'Bold', 'Deep', 'Floral', 'Fresh', 'Grand', 'Heavy', 'Light', 'Soft', 'Sweet'
  ]
  const nouns = [
    'Reverie', 'Elixir', 'Alchemy', 'Solstice', 'Equinox', 'Mirage', 'Serenity', 'Euphoria', 'Odyssey', 'Lumière',
    'Mystique', 'Essence', 'Aura', 'Nexus', 'Cascade', 'Horizon', 'Zenith', 'Tempest', 'Solace', 'Opulence',
    'Sonata', 'Reverie', 'Voyage', 'Memoir', 'Requiem', 'Fantasia', 'Nocturne', 'Prelude', 'Finale', 'Overture',
    'Garden', 'Forest', 'Desert', 'Ocean', 'Summit', 'Valley', 'Canyon', 'Meadow', 'Lagoon', 'Haven',
    'Echo', 'Whisper', 'Murmur', 'Thunder', 'Lightning', 'Breeze', 'Storm', 'Calm', 'Wave', 'Tide',
    'Dream', 'Vision', 'Illusion', 'Fantasy', 'Legend', 'Chronicle', 'Fable', 'Myth', 'Saga', 'Tale'
  ]
  const name = `${adjectives[(i * 3) % adjectives.length]} ${nouns[(i * 7 + 13) % nouns.length]}`

  const seasonCount = 1 + (i % 3)
  const season = pick(SEASONS, seasonCount, i)
  
  const occasions = ['daily_wear', 'office', 'date_night', 'special_event', 'gym', 'clubbing']
  const occasionCount = 1 + (i % 2)
  const occasion = pick(occasions, occasionCount, i + 5)
  
  const popScore = Math.round(((3.5 + (i % 15) * 0.1) / 5.0 * 0.5 + Math.min(10 + (i * 17) % 800, 5000) / 5000 * 0.3) * 100) / 100;

  const stores = ['Nykaa', 'Amazon India', 'Tata CLiQ Luxury', 'Sephora India', 'Myntra', 'Flipkart'];
  const numLinks = 2 + (i % 3);
  const purchaseLinks = Array.from({ length: numLinks }).map((_, j) => ({
    storeName: stores[(i + j) % stores.length],
    price: price - (j * 200),
    url: `https://www.nykaa.com/search/result/?q=${encodeURIComponent(name + ' ' + brand)}&root=search&searchType=Manual`
  }));

  return {
    name,
    brand,
    description: `A refined ${family.toLowerCase()} fragrance with notes of ${topN[0]} and ${midN[0]}. ${gender === 'unisex' ? 'Designed for all.' : `Perfect for the discerning ${gender} wearer.`}`,
    olfactoryFamily: family,
    gender,
    topNotes: topN,
    middleNotes: midN,
    baseNotes: baseN,
    season,
    occasion,
    longevity,
    sillage,
    concentration: conc,
    price,
    rating: Math.round((3.5 + (i % 15) * 0.1) * 10) / 10,
    reviewCount: 10 + (i * 17) % 800,
    popularityScore: popScore,
    isFeatured: i % 10 === 0,
    isTrending: i % 7 === 0,
    viewCount: (i * 53) % 5000,
    imageUrl,
    purchaseLinks,
  }
}

// ── Mongoose Schema (minimal inline) ──────────────────────────────────────────
const PerfumeSchema = new mongoose.Schema({
  name: String, brand: String, description: String, olfactoryFamily: String,
  gender: String, topNotes: [String], middleNotes: [String], baseNotes: [String],
  season: [String], occasion: [String], longevity: String, sillage: String, concentration: String,
  price: Number, rating: Number, reviewCount: Number, popularityScore: Number, isFeatured: Boolean,
  isTrending: Boolean, viewCount: Number, imageUrl: String, perfumer: String,
  launchYear: Number, volume: Number, purchaseLinks: [{ storeName: String, price: Number, url: String }],
}, { timestamps: true })

async function seed() {
  await mongoose.connect(MONGO_URI)
  console.log('✅ Connected to MongoDB')

  const Perfume = mongoose.model('Perfume', PerfumeSchema)
  await Perfume.deleteMany({})
  console.log('🗑️  Cleared existing perfumes')

  // Insert iconic perfumes
  const iconicDocs = ICONIC.map(p => ({ ...p, viewCount: Math.floor(Math.random() * 5000) + 1000, volume: 100 }))
  await Perfume.insertMany(iconicDocs)
  console.log(`✅ Inserted ${iconicDocs.length} iconic perfumes`)

  // Generate & insert batches of 200
  const GEN_COUNT = 1200
  let inserted = 0
  for (let batch = 0; batch < GEN_COUNT; batch += 200) {
    const docs = []
    for (let i = batch; i < Math.min(batch + 200, GEN_COUNT); i++) {
      docs.push({ ...genPerfume(i), volume: 50 + (i % 4) * 25 })
    }
    await Perfume.insertMany(docs)
    inserted += docs.length
    process.stdout.write(`\r🌱 Generated ${inserted}/${GEN_COUNT} perfumes...`)
  }

  const total = await Perfume.countDocuments()
  const featured = await Perfume.countDocuments({ isFeatured: true })
  const trending = await Perfume.countDocuments({ isTrending: true })

  console.log(`\n\n🎉 Done! Total: ${total} perfumes`)
  console.log(`   💎 Featured: ${featured}`)
  console.log(`   🔥 Trending: ${trending}`)
  console.log(`   🏷️  Iconic: ${iconicDocs.length}`)
  console.log(`   🔄 Generated: ${GEN_COUNT}`)

  await mongoose.disconnect()
  process.exit(0)
}

seed().catch(err => { console.error(err); process.exit(1) })
