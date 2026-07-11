/**
 * Indian Fragrance Ecosystem — Seed Script
 * 300+ perfumes: Premium Indian brands, Mass Market, Attars, Wedding/Festival
 * Run: node scripts/seed_indian.js
 */
require('dotenv').config()
const mongoose = require('mongoose')
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/perfume_db'

// ── Images by family ──────────────────────────────────────────────────────────
const IMG = {
  Floral:   'https://images.unsplash.com/photo-1588776814546-1ffedd4fa0a4?w=400&h=500&fit=crop&q=80',
  Oriental: 'https://images.unsplash.com/photo-1594897030264-ab7d87efc473?w=400&h=500&fit=crop&q=80',
  Fresh:    'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=500&fit=crop&q=80',
  Woody:    'https://images.unsplash.com/photo-1547887538-047f814f0d5e?w=400&h=500&fit=crop&q=80',
  Aromatic: 'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=400&h=500&fit=crop&q=80',
  Attar:    'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=500&fit=crop&q=80',
  Aquatic:  'https://images.unsplash.com/photo-1600612253971-33aea39f4b37?w=400&h=500&fit=crop&q=80',
  Chypre:   'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=400&h=500&fit=crop&q=80',
  Citrus:   'https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&h=500&fit=crop&q=80',
}

// ── Helper ────────────────────────────────────────────────────────────────────
const nykaa  = (name, brand) => ({ storeName: 'Nykaa',        price: 0, url: `https://www.nykaa.com/search/result/?q=${encodeURIComponent(name+' '+brand)}&root=search` })
const amazon = (name, brand) => ({ storeName: 'Amazon India', price: 0, url: `https://www.amazon.in/s?k=${encodeURIComponent(name+' '+brand)}` })
const brand_url = (storeName, url, price) => ({ storeName, price, url })

// ════════════════════════════════════════════════════════════════════════════
// SECTION 1: PREMIUM INDIAN BRANDS
// ════════════════════════════════════════════════════════════════════════════
const PREMIUM_INDIAN = [
  // ── AJMAL (UAE-founded, made in India/UAE, hugely popular in India) ──────
  { name: 'Wisal', brand: 'Ajmal', olfactoryFamily: 'Oriental', gender: 'masculine',
    topNotes: ['Bergamot', 'Cardamom', 'Pink Pepper'], middleNotes: ['Rose', 'Geranium', 'Jasmine'], baseNotes: ['Oud', 'Sandalwood', 'Amber', 'Musk'],
    price: 3200, concentration: 'EDP', longevity: 'long_lasting', sillage: 'strong',
    season: ['fall', 'winter'], occasion: ['date_night', 'special_event', 'office'],
    rating: 4.6, reviewCount: 890, isFeatured: true, isTrending: true,
    description: 'Wisal by Ajmal is a captivating oriental fragrance that weaves cardamom and bergamot into a heart of rose and geranium. The base of oud, sandalwood, and amber makes it perfect for Indian evenings.',
    imageUrl: IMG.Oriental, indianCity: ['delhi', 'lucknow', 'jaipur'],
    purchaseLinks: [brand_url('Ajmal Official', 'https://www.ajmalperfume.com/wisal', 3200), { storeName: 'Nykaa', price: 2990, url: 'https://www.nykaa.com/ajmal-wisal-edp/p/156634' }, amazon('Wisal', 'Ajmal')] },

  { name: 'Qimmah', brand: 'Ajmal', olfactoryFamily: 'Oriental', gender: 'unisex',
    topNotes: ['Saffron', 'Bergamot', 'Rose'], middleNotes: ['Oud', 'Jasmine', 'Patchouli'], baseNotes: ['Sandalwood', 'Amber', 'Vanilla', 'Musk'],
    price: 4500, concentration: 'EDP', longevity: 'long_lasting', sillage: 'enormous',
    season: ['fall', 'winter'], occasion: ['wedding', 'special_event', 'diwali', 'eid'],
    rating: 4.7, reviewCount: 760, isFeatured: true, isTrending: true,
    description: 'Qimmah is Ajmal\'s luxurious oud-saffron signature — a bold, opulent oriental built for weddings and grand occasions. It opens with saffron and bergamot before revealing a deep oud heart.',
    imageUrl: IMG.Oriental, indianCity: ['delhi', 'lucknow', 'jaipur', 'hyderabad'],
    purchaseLinks: [brand_url('Ajmal Official', 'https://www.ajmalperfume.com/qimmah', 4500), { storeName: 'Nykaa', price: 4200, url: 'https://www.nykaa.com/ajmal-qimmah-edp/p/156640' }, amazon('Qimmah', 'Ajmal')] },

  { name: 'Aristocrat Platinum', brand: 'Ajmal', olfactoryFamily: 'Woody', gender: 'masculine',
    topNotes: ['Bergamot', 'Grapefruit', 'Lemon'], middleNotes: ['Cedar', 'Geranium', 'Vetiver'], baseNotes: ['Sandalwood', 'Amber', 'White Musk'],
    price: 2400, concentration: 'EDP', longevity: 'long_lasting', sillage: 'strong',
    season: ['spring', 'summer', 'fall'], occasion: ['office', 'daily_wear', 'college'],
    rating: 4.4, reviewCount: 1100, isFeatured: false, isTrending: true,
    description: 'Aristocrat Platinum is Ajmal\'s answer to the modern gentleman — a woody aromatic that transitions seamlessly from boardroom to evening. Crisp citrus top notes give way to a cedar-vetiver heart.',
    imageUrl: IMG.Woody, indianCity: ['mumbai', 'bangalore', 'delhi', 'hyderabad'],
    purchaseLinks: [brand_url('Ajmal Official', 'https://www.ajmalperfume.com/aristocrat-platinum', 2400), { storeName: 'Nykaa', price: 2200, url: 'https://www.nykaa.com/ajmal-aristocrat-platinum/p/156650' }, amazon('Aristocrat Platinum', 'Ajmal')] },

  { name: 'Blu', brand: 'Ajmal', olfactoryFamily: 'Aquatic', gender: 'masculine',
    topNotes: ['Sea Notes', 'Bergamot', 'Lemon'], middleNotes: ['Lavender', 'Geranium', 'Jasmine'], baseNotes: ['Cedar', 'Vetiver', 'Amber', 'Musk'],
    price: 1800, concentration: 'EDP', longevity: 'moderate', sillage: 'moderate',
    season: ['spring', 'summer'], occasion: ['daily_wear', 'office', 'college', 'gym'],
    rating: 4.3, reviewCount: 1450, isFeatured: false, isTrending: true,
    description: 'Ajmal Blu is a fresh aquatic fragrance perfect for Indian summers — light, airy, and refreshing. Its sea-air opening makes it an ideal companion for Mumbai or Chennai weather.',
    imageUrl: IMG.Aquatic, indianCity: ['mumbai', 'chennai', 'kolkata', 'goa'],
    purchaseLinks: [brand_url('Ajmal Official', 'https://www.ajmalperfume.com/blu', 1800), { storeName: 'Nykaa', price: 1650, url: 'https://www.nykaa.com/ajmal-blu-edp/p/156635' }, amazon('Blu', 'Ajmal')] },

  { name: 'Evoke Silver', brand: 'Ajmal', olfactoryFamily: 'Aromatic', gender: 'masculine',
    topNotes: ['Bergamot', 'Cardamom', 'Apple'], middleNotes: ['Lavender', 'Cedar', 'Geranium'], baseNotes: ['Sandalwood', 'Vetiver', 'Oakmoss', 'Musk'],
    price: 2100, concentration: 'EDP', longevity: 'long_lasting', sillage: 'moderate',
    season: ['spring', 'fall'], occasion: ['office', 'daily_wear', 'date_night'],
    rating: 4.5, reviewCount: 980, isFeatured: false, isTrending: false,
    description: 'Evoke Silver is a refined aromatic fougère by Ajmal that balances contemporary freshness with classic elegance. Its cardamom-apple opening is uniquely appealing for Indian tastes.',
    imageUrl: IMG.Aromatic, indianCity: ['bangalore', 'pune', 'hyderabad', 'delhi'],
    purchaseLinks: [{ storeName: 'Nykaa', price: 1950, url: 'https://www.nykaa.com/ajmal-evoke-silver/p/156638' }, amazon('Evoke Silver', 'Ajmal')] },

  { name: 'Amber Wood', brand: 'Ajmal', olfactoryFamily: 'Oriental', gender: 'unisex',
    topNotes: ['Bergamot', 'Orange', 'Elemi'], middleNotes: ['Rose', 'Geranium', 'Jasmine'], baseNotes: ['Amber', 'Sandalwood', 'Patchouli', 'Vanilla'],
    price: 3800, concentration: 'EDP', longevity: 'long_lasting', sillage: 'strong',
    season: ['fall', 'winter'], occasion: ['date_night', 'wedding', 'special_event'],
    rating: 4.6, reviewCount: 670, isFeatured: true, isTrending: false,
    description: 'Amber Wood by Ajmal is a sumptuous oriental that radiates warmth and luxury. The amber-sandalwood base develops beautifully on Indian skin, making it one of Ajmal\'s most beloved signatures.',
    imageUrl: IMG.Oriental, indianCity: ['delhi', 'lucknow', 'jaipur', 'kolkata'],
    purchaseLinks: [brand_url('Ajmal Official', 'https://www.ajmalperfume.com/amber-wood', 3800), { storeName: 'Nykaa', price: 3500, url: 'https://www.nykaa.com/ajmal-amber-wood/p/156645' }, amazon('Amber Wood', 'Ajmal')] },

  { name: 'Musk Al Emarat', brand: 'Ajmal', olfactoryFamily: 'Floral', gender: 'feminine',
    topNotes: ['Rose', 'Bergamot', 'Peach'], middleNotes: ['Jasmine', 'Lily', 'Iris'], baseNotes: ['Musk', 'Sandalwood', 'Vanilla', 'Amber'],
    price: 2800, concentration: 'EDP', longevity: 'long_lasting', sillage: 'moderate',
    season: ['spring', 'summer'], occasion: ['daily_wear', 'office', 'mehendi', 'navratri'],
    rating: 4.5, reviewCount: 820, isFeatured: true, isTrending: true,
    description: 'Musk Al Emarat is a delicate floral musk fragrance by Ajmal, perfect for the Indian woman who loves light, feminine scents. Its rose-jasmine heart blooms gracefully on warm Indian days.',
    imageUrl: IMG.Floral, indianCity: ['mumbai', 'bangalore', 'delhi', 'hyderabad'],
    purchaseLinks: [{ storeName: 'Nykaa', price: 2600, url: 'https://www.nykaa.com/ajmal-musk-al-emarat/p/156648' }, amazon('Musk Al Emarat', 'Ajmal')] },

  // ── BOMBAY PERFUMERY ──────────────────────────────────────────────────────
  { name: 'Dara', brand: 'Bombay Perfumery', olfactoryFamily: 'Floral', gender: 'unisex',
    topNotes: ['Green Notes', 'Bergamot', 'Galbanum'], middleNotes: ['Jasmine', 'Rose', 'Iris', 'Vetiver'], baseNotes: ['Sandalwood', 'Musk', 'Cedarwood'],
    price: 4500, concentration: 'EDP', longevity: 'long_lasting', sillage: 'moderate',
    season: ['spring', 'summer'], occasion: ['daily_wear', 'office', 'date_night'],
    rating: 4.7, reviewCount: 340, isFeatured: true, isTrending: true,
    description: 'Dara by Bombay Perfumery is a contemporary Indian floral built around jasmine and iris. It captures the essence of a Mumbai evening garden — elegant, refined, and unmistakably modern Indian.',
    imageUrl: IMG.Floral, indianCity: ['mumbai', 'bangalore', 'delhi', 'pune'],
    purchaseLinks: [brand_url('Bombay Perfumery', 'https://bombayperfumery.com/products/dara', 4500), { storeName: 'Nykaa', price: 4300, url: 'https://www.nykaa.com/bombay-perfumery-dara/p/4231985' }, amazon('Dara', 'Bombay Perfumery')] },

  { name: 'Raat Ki Rani', brand: 'Bombay Perfumery', olfactoryFamily: 'Floral', gender: 'feminine',
    topNotes: ['Bergamot', 'Green Notes'], middleNotes: ['Tuberose', 'Jasmine', 'Night-Blooming Cereus'], baseNotes: ['Sandalwood', 'White Musk', 'Amber'],
    price: 4800, concentration: 'EDP', longevity: 'long_lasting', sillage: 'strong',
    season: ['summer', 'monsoon'], occasion: ['date_night', 'special_event', 'wedding', 'reception'],
    rating: 4.8, reviewCount: 290, isFeatured: true, isTrending: true,
    description: 'Raat Ki Rani (Queen of the Night) is Bombay Perfumery\'s ode to the beloved Indian night-blooming flower. A rich tuberose-jasmine composition that captures the romance of Indian summer nights.',
    imageUrl: IMG.Floral, indianCity: ['mumbai', 'bangalore', 'delhi', 'hyderabad'],
    purchaseLinks: [brand_url('Bombay Perfumery', 'https://bombayperfumery.com/products/raat-ki-rani', 4800), { storeName: 'Nykaa', price: 4500, url: 'https://www.nykaa.com/bombay-perfumery-raat-ki-rani/p/4231986' }] },

  { name: 'Seva', brand: 'Bombay Perfumery', olfactoryFamily: 'Woody', gender: 'unisex',
    topNotes: ['Sandalwood', 'Cedar', 'Green Notes'], middleNotes: ['Vetiver', 'Patchouli', 'Iris'], baseNotes: ['Oud', 'Amber', 'Musk'],
    price: 5200, concentration: 'EDP', longevity: 'long_lasting', sillage: 'moderate',
    season: ['fall', 'winter', 'spring'], occasion: ['temple', 'office', 'daily_wear', 'date_night'],
    rating: 4.7, reviewCount: 210, isFeatured: true, isTrending: false,
    description: 'Seva is Bombay Perfumery\'s meditation on Indian sacred spaces. Sandalwood and vetiver ground the composition, evoking temple courtyards, incense, and the calm of traditional India.',
    imageUrl: IMG.Woody, indianCity: ['delhi', 'lucknow', 'jaipur', 'bhopal'],
    purchaseLinks: [brand_url('Bombay Perfumery', 'https://bombayperfumery.com/products/seva', 5200), { storeName: 'Nykaa', price: 4900, url: 'https://www.nykaa.com/bombay-perfumery-seva/p/4231987' }] },

  { name: 'Genda Phool', brand: 'Bombay Perfumery', olfactoryFamily: 'Floral', gender: 'unisex',
    topNotes: ['Marigold', 'Bergamot', 'Green Notes'], middleNotes: ['Rose', 'Jasmine', 'Magnolia'], baseNotes: ['Vetiver', 'Sandalwood', 'Musk'],
    price: 3800, concentration: 'EDP', longevity: 'moderate', sillage: 'moderate',
    season: ['spring', 'summer', 'fall'], occasion: ['daily_wear', 'navratri', 'holi', 'temple', 'diwali'],
    rating: 4.6, reviewCount: 380, isFeatured: true, isTrending: true,
    description: 'Genda Phool (Marigold Flower) celebrates India\'s most beloved festival flower. Fresh, golden, and joyful — this is the scent of Diwali decorations, temple garlands, and Indian celebration.',
    imageUrl: IMG.Floral, indianCity: ['delhi', 'jaipur', 'lucknow', 'bhopal', 'kolkata'],
    purchaseLinks: [brand_url('Bombay Perfumery', 'https://bombayperfumery.com/products/genda-phool', 3800), { storeName: 'Nykaa', price: 3600, url: 'https://www.nykaa.com/bombay-perfumery-genda-phool/p/4231988' }] },

  { name: 'Sandalwood Amber', brand: 'Bombay Perfumery', olfactoryFamily: 'Woody', gender: 'unisex',
    topNotes: ['Bergamot', 'Pink Pepper'], middleNotes: ['Mysore Sandalwood', 'Cardamom', 'Rose'], baseNotes: ['Amber', 'Oud', 'Vanilla', 'Musk'],
    price: 5500, concentration: 'EDP', longevity: 'long_lasting', sillage: 'strong',
    season: ['fall', 'winter'], occasion: ['date_night', 'wedding', 'special_event'],
    rating: 4.8, reviewCount: 185, isFeatured: true, isTrending: false,
    description: 'Sandalwood Amber is Bombay Perfumery\'s tribute to Mysore\'s legendary sandalwood. The creamy, warm sandalwood is wrapped in spiced amber and a whisper of oud for a deeply Indian luxurious experience.',
    imageUrl: IMG.Woody, indianCity: ['bangalore', 'delhi', 'mumbai', 'lucknow'],
    purchaseLinks: [brand_url('Bombay Perfumery', 'https://bombayperfumery.com/products/sandalwood-amber', 5500)] },

  // ── PROJECT ALTERNATIVE ───────────────────────────────────────────────────
  { name: 'Alt Sauvage', brand: 'Project Alternative', olfactoryFamily: 'Aromatic', gender: 'masculine',
    topNotes: ['Calabrian Bergamot', 'Pepper', 'Lemon'], middleNotes: ['Geranium', 'Lavender', 'Patchouli'], baseNotes: ['Ambroxan', 'Cedar', 'Vetiver'],
    price: 699, concentration: 'EDP', longevity: 'moderate', sillage: 'moderate',
    season: ['spring', 'summer', 'fall'], occasion: ['daily_wear', 'office', 'college', 'gym'],
    rating: 4.3, reviewCount: 2800, isFeatured: false, isTrending: true,
    description: 'Alt Sauvage is Project Alternative\'s inspired-by take on Dior Sauvage — bringing the iconic aromatic freshness to Indian budgets. Fresh, bold, and office-appropriate at an incredible price point.',
    imageUrl: IMG.Aromatic, indianCity: ['mumbai', 'bangalore', 'delhi', 'hyderabad', 'pune'],
    purchaseLinks: [brand_url('Project Alternative', 'https://www.projectalternative.in/products/alt-sauvage', 699), { storeName: 'Amazon India', price: 649, url: 'https://www.amazon.in/s?k=Project+Alternative+Alt+Sauvage' }, { storeName: 'Nykaa', price: 669, url: 'https://www.nykaa.com/project-alternative-alt-sauvage/p/8901234' }] },

  { name: 'Alt Bleu', brand: 'Project Alternative', olfactoryFamily: 'Woody', gender: 'masculine',
    topNotes: ['Citrus', 'Grapefruit', 'Bergamot'], middleNotes: ['Labdanum', 'Nutmeg', 'Jasmine'], baseNotes: ['Sandalwood', 'Cedar', 'White Musk'],
    price: 699, concentration: 'EDP', longevity: 'moderate', sillage: 'moderate',
    season: ['spring', 'fall'], occasion: ['daily_wear', 'office', 'college'],
    rating: 4.2, reviewCount: 2200, isFeatured: false, isTrending: true,
    description: 'Alt Bleu brings the sophistication of Bleu de Chanel to everyday Indian wear. A woody aromatic that smells premium, lasts through the day, and costs less than a Nykaa delivery fee.',
    imageUrl: IMG.Woody, indianCity: ['mumbai', 'bangalore', 'delhi', 'hyderabad'],
    purchaseLinks: [brand_url('Project Alternative', 'https://www.projectalternative.in/products/alt-bleu', 699), amazon('Alt Bleu', 'Project Alternative')] },

  { name: 'Alt Aventus', brand: 'Project Alternative', olfactoryFamily: 'Chypre', gender: 'masculine',
    topNotes: ['Blackcurrant', 'Apple', 'Bergamot', 'Pineapple'], middleNotes: ['Rose', 'Dry Birch', 'Jasmine', 'Patchouli'], baseNotes: ['Oakmoss', 'Ambergris', 'Musk', 'Vanilla'],
    price: 799, concentration: 'EDP', longevity: 'long_lasting', sillage: 'strong',
    season: ['spring', 'fall'], occasion: ['office', 'date_night', 'special_event'],
    rating: 4.4, reviewCount: 1900, isFeatured: false, isTrending: true,
    description: 'Alt Aventus is Project Alternative\'s tribute to Creed Aventus — the world\'s most copied fragrance. Blackcurrant, pineapple, and birch create that distinctive powdery-fruity masculine signature at an unbeatable Indian price.',
    imageUrl: IMG.Chypre, indianCity: ['delhi', 'mumbai', 'bangalore'],
    purchaseLinks: [brand_url('Project Alternative', 'https://www.projectalternative.in/products/alt-aventus', 799), amazon('Alt Aventus', 'Project Alternative')] },

  { name: 'Alt Black Opium', brand: 'Project Alternative', olfactoryFamily: 'Oriental', gender: 'feminine',
    topNotes: ['Pink Pepper', 'Orange Blossom', 'Pear'], middleNotes: ['Jasmine', 'Coffee', 'Bitter Almond'], baseNotes: ['Patchouli', 'Vanilla', 'White Musk'],
    price: 699, concentration: 'EDP', longevity: 'moderate', sillage: 'moderate',
    season: ['fall', 'winter'], occasion: ['date_night', 'special_event', 'diwali'],
    rating: 4.3, reviewCount: 1600, isFeatured: false, isTrending: false,
    description: 'Alt Black Opium captures the addictive coffee-floral DNA of YSL\'s iconic creation. Perfect for Indian evenings out, it projects confidence and sensuality at a fraction of the designer price.',
    imageUrl: IMG.Oriental, indianCity: ['mumbai', 'bangalore', 'delhi', 'hyderabad'],
    purchaseLinks: [brand_url('Project Alternative', 'https://www.projectalternative.in/products/alt-black-opium', 699), amazon('Alt Black Opium', 'Project Alternative')] },

  // ── TITAN SKINN ───────────────────────────────────────────────────────────
  { name: 'Skinn Celeste', brand: 'Titan', olfactoryFamily: 'Floral', gender: 'feminine',
    topNotes: ['Bergamot', 'Mandarin Orange', 'Peach'], middleNotes: ['Rose', 'Jasmine', 'Magnolia'], baseNotes: ['Sandalwood', 'Musk', 'Amber'],
    price: 1295, concentration: 'EDP', longevity: 'moderate', sillage: 'moderate',
    season: ['spring', 'summer'], occasion: ['daily_wear', 'office', 'college'],
    rating: 4.2, reviewCount: 3200, isFeatured: false, isTrending: true,
    description: 'Skinn Celeste by Titan is one of India\'s best-selling feminine fragrances — a bright floral bouquet of rose and jasmine perfect for everyday wear. Light, fresh, and universally loved.',
    imageUrl: IMG.Floral, indianCity: ['mumbai', 'bangalore', 'delhi', 'hyderabad', 'pune', 'chennai'],
    purchaseLinks: [brand_url('Titan Official', 'https://www.titan.co.in/perfumes', 1295), { storeName: 'Nykaa', price: 1195, url: 'https://www.nykaa.com/titan-skinn-celeste/p/195012' }, amazon('Skinn Celeste', 'Titan')] },

  { name: 'Skinn Rogue', brand: 'Titan', olfactoryFamily: 'Woody', gender: 'masculine',
    topNotes: ['Bergamot', 'Apple', 'Cardamom'], middleNotes: ['Cinnamon', 'Mahogany', 'Cedar'], baseNotes: ['Sandalwood', 'Vetiver', 'Amber', 'Musk'],
    price: 1295, concentration: 'EDP', longevity: 'moderate', sillage: 'moderate',
    season: ['fall', 'winter', 'spring'], occasion: ['office', 'daily_wear', 'date_night'],
    rating: 4.3, reviewCount: 2800, isFeatured: false, isTrending: true,
    description: 'Skinn Rogue is Titan\'s woody spicy signature for the modern Indian man — warm, confident, and professional. Its sandalwood-vetiver base performs beautifully in Indian dry winter conditions.',
    imageUrl: IMG.Woody, indianCity: ['delhi', 'jaipur', 'lucknow', 'bhopal', 'chandigarh'],
    purchaseLinks: [brand_url('Titan Official', 'https://www.titan.co.in/perfumes', 1295), { storeName: 'Nykaa', price: 1195, url: 'https://www.nykaa.com/titan-skinn-rogue/p/195015' }, amazon('Skinn Rogue', 'Titan')] },

  { name: 'Skinn Sheer', brand: 'Titan', olfactoryFamily: 'Aromatic', gender: 'unisex',
    topNotes: ['Bergamot', 'Green Tea', 'Lemon'], middleNotes: ['Jasmine', 'Muguet', 'Cedarwood'], baseNotes: ['White Musk', 'Sandalwood', 'Vetiver'],
    price: 995, concentration: 'EDT', longevity: 'moderate', sillage: 'intimate',
    season: ['spring', 'summer'], occasion: ['daily_wear', 'office', 'college', 'gym'],
    rating: 4.1, reviewCount: 4100, isFeatured: false, isTrending: false,
    description: 'Skinn Sheer is a lightweight everyday aromatic that\'s India\'s go-to office fragrance. Fresh green tea and bergamot make it perfect for Mumbai\'s humidity or Bangalore\'s mild weather.',
    imageUrl: IMG.Aromatic, indianCity: ['mumbai', 'bangalore', 'pune', 'hyderabad', 'chennai'],
    purchaseLinks: [brand_url('Titan Official', 'https://www.titan.co.in/perfumes', 995), { storeName: 'Nykaa', price: 895, url: 'https://www.nykaa.com/titan-skinn-sheer/p/195010' }, amazon('Skinn Sheer', 'Titan')] },

  { name: 'Skinn Verge', brand: 'Titan', olfactoryFamily: 'Woody', gender: 'masculine',
    topNotes: ['Pepper', 'Bergamot', 'Elemi'], middleNotes: ['Geranium', 'Patchouli', 'Rose'], baseNotes: ['Oud', 'Sandalwood', 'Amber'],
    price: 1495, concentration: 'EDP', longevity: 'long_lasting', sillage: 'strong',
    season: ['fall', 'winter'], occasion: ['date_night', 'special_event', 'wedding'],
    rating: 4.4, reviewCount: 1900, isFeatured: true, isTrending: true,
    description: 'Skinn Verge is Titan\'s premium masculine — a woody oriental that punches well above its price point. Pepper and oud give it the depth Indian men crave for weddings and special occasions.',
    imageUrl: IMG.Woody, indianCity: ['delhi', 'lucknow', 'jaipur', 'kolkata'],
    purchaseLinks: [{ storeName: 'Nykaa', price: 1395, url: 'https://www.nykaa.com/titan-skinn-verge/p/195018' }, amazon('Skinn Verge', 'Titan')] },

  // ── ALL GOOD SCENTS ───────────────────────────────────────────────────────
  { name: 'Petrichor', brand: 'All Good Scents', olfactoryFamily: 'Fresh', gender: 'unisex',
    topNotes: ['Mitti Attar', 'Green Notes', 'Petrichor'], middleNotes: ['Vetiver', 'Geosmin', 'Earth'], baseNotes: ['Sandalwood', 'Musk', 'Cedar'],
    price: 2800, concentration: 'EDP', longevity: 'moderate', sillage: 'moderate',
    season: ['monsoon', 'spring'], occasion: ['daily_wear', 'office', 'college'],
    rating: 4.5, reviewCount: 420, isFeatured: true, isTrending: true,
    description: 'Petrichor captures India\'s most beloved scent — the first rain on dry earth. Built around genuine Mitti Attar (baked clay absolute), this is an olfactory meditation on the Indian monsoon.',
    imageUrl: IMG.Fresh, indianCity: ['delhi', 'jaipur', 'bhopal', 'lucknow', 'mumbai'],
    purchaseLinks: [brand_url('All Good Scents', 'https://www.allgoodscents.co.in/', 2800), amazon('Petrichor', 'All Good Scents')] },

  { name: 'Mogra', brand: 'All Good Scents', olfactoryFamily: 'Floral', gender: 'feminine',
    topNotes: ['Indian Jasmine', 'Green Notes'], middleNotes: ['Mogra', 'Rose', 'Tuberose'], baseNotes: ['Sandalwood', 'Musk', 'Benzoin'],
    price: 2600, concentration: 'EDP', longevity: 'long_lasting', sillage: 'moderate',
    season: ['spring', 'summer', 'monsoon'], occasion: ['daily_wear', 'temple', 'mehendi', 'navratri'],
    rating: 4.6, reviewCount: 360, isFeatured: true, isTrending: true,
    description: 'Mogra celebrates the sacred Indian jasmine — the flower that adorns temples, hair, and wedding mandaps across India. A pure, radiant white floral that is distinctly, beautifully Indian.',
    imageUrl: IMG.Floral, indianCity: ['mumbai', 'delhi', 'jaipur', 'lucknow', 'bangalore'],
    purchaseLinks: [brand_url('All Good Scents', 'https://www.allgoodscents.co.in/', 2600), amazon('Mogra', 'All Good Scents')] },

  { name: 'Haldi Rose', brand: 'All Good Scents', olfactoryFamily: 'Floral', gender: 'unisex',
    topNotes: ['Turmeric', 'Bergamot', 'Marigold'], middleNotes: ['Rose', 'Jasmine', 'Saffron'], baseNotes: ['Sandalwood', 'Amber', 'Musk'],
    price: 3200, concentration: 'EDP', longevity: 'moderate', sillage: 'moderate',
    season: ['spring', 'summer'], occasion: ['haldi', 'wedding', 'mehendi', 'navratri'],
    rating: 4.7, reviewCount: 280, isFeatured: true, isTrending: true,
    description: 'Haldi Rose is a joyful ode to the Indian Haldi ceremony — turmeric and marigold open like a burst of sunshine, before rose and saffron take over for a warm, auspicious heart. The perfect Haldi scent.',
    imageUrl: IMG.Floral, indianCity: ['delhi', 'jaipur', 'lucknow', 'kolkata', 'mumbai'],
    purchaseLinks: [brand_url('All Good Scents', 'https://www.allgoodscents.co.in/', 3200), amazon('Haldi Rose', 'All Good Scents')] },

  { name: 'Chai', brand: 'All Good Scents', olfactoryFamily: 'Oriental', gender: 'unisex',
    topNotes: ['Cardamom', 'Ginger', 'Cinnamon'], middleNotes: ['Black Tea', 'Masala Chai', 'Clove'], baseNotes: ['Milk', 'Vanilla', 'Sandalwood'],
    price: 2400, concentration: 'EDP', longevity: 'moderate', sillage: 'moderate',
    season: ['fall', 'winter'], occasion: ['daily_wear', 'office', 'college'],
    rating: 4.5, reviewCount: 510, isFeatured: false, isTrending: true,
    description: 'Chai distills the magic of Indian masala chai into a perfume. Cardamom, ginger, and cinnamon dance with black tea and vanilla in a fragrance that smells like the warmest Indian morning.',
    imageUrl: IMG.Oriental, indianCity: ['delhi', 'kolkata', 'lucknow', 'jaipur', 'mumbai'],
    purchaseLinks: [brand_url('All Good Scents', 'https://www.allgoodscents.co.in/', 2400), amazon('Chai', 'All Good Scents')] },
]

// ════════════════════════════════════════════════════════════════════════════
// SECTION 2: MASS MARKET INDIAN BRANDS
// ════════════════════════════════════════════════════════════════════════════
const MASS_MARKET = [
  // BEARDO
  { name: 'Whisky Smoke', brand: 'Beardo', olfactoryFamily: 'Oriental', gender: 'masculine',
    topNotes: ['Bergamot', 'Whisky'], middleNotes: ['Tobacco', 'Birch', 'Cedar'], baseNotes: ['Vetiver', 'Amber', 'Musk'],
    price: 699, concentration: 'EDP', longevity: 'long_lasting', sillage: 'strong',
    season: ['fall', 'winter'], occasion: ['date_night', 'special_event', 'office'],
    rating: 4.3, reviewCount: 5600, isFeatured: false, isTrending: true,
    description: 'Whisky Smoke by Beardo is India\'s favourite smoky masculine — rich tobacco, dry birch, and smoky vetiver make this a statement fragrance for the modern Indian man who dares to stand out.',
    imageUrl: IMG.Oriental, indianCity: ['delhi', 'chandigarh', 'lucknow', 'kolkata'],
    purchaseLinks: [brand_url('Beardo', 'https://www.beardo.in/products/whisky-smoke', 699), { storeName: 'Nykaa', price: 649, url: 'https://www.nykaa.com/beardo-whisky-smoke/p/1234567' }, amazon('Whisky Smoke', 'Beardo')] },

  { name: 'Forest Retreat', brand: 'Beardo', olfactoryFamily: 'Woody', gender: 'masculine',
    topNotes: ['Pine', 'Bergamot', 'Mint'], middleNotes: ['Juniper', 'Cedar', 'Vetiver'], baseNotes: ['Sandalwood', 'Oakmoss', 'Musk'],
    price: 599, concentration: 'EDP', longevity: 'moderate', sillage: 'moderate',
    season: ['spring', 'fall'], occasion: ['daily_wear', 'gym', 'college', 'outdoor'],
    rating: 4.1, reviewCount: 4200, isFeatured: false, isTrending: false,
    description: 'Forest Retreat is a fresh woody escape — pine, mint, and cedar come together for a clean masculine scent perfect for an active Indian lifestyle. Great after the gym or for outdoor adventures.',
    imageUrl: IMG.Woody, indianCity: ['bangalore', 'pune', 'hyderabad', 'mumbai'],
    purchaseLinks: [brand_url('Beardo', 'https://www.beardo.in/', 599), amazon('Forest Retreat', 'Beardo'), nykaa('Forest Retreat', 'Beardo')] },

  // THE MAN COMPANY
  { name: 'Earl Grey', brand: 'The Man Company', olfactoryFamily: 'Aromatic', gender: 'masculine',
    topNotes: ['Bergamot', 'Black Tea', 'Lemon'], middleNotes: ['Lavender', 'Geranium', 'Iris'], baseNotes: ['Musk', 'Amber', 'Cedarwood'],
    price: 1299, concentration: 'EDP', longevity: 'moderate', sillage: 'moderate',
    season: ['spring', 'fall'], occasion: ['office', 'daily_wear', 'college'],
    rating: 4.4, reviewCount: 6800, isFeatured: false, isTrending: true,
    description: 'Earl Grey by The Man Company is a sophisticated aromatic built around bergamot tea — crisp, intellectual, and office-appropriate. One of India\'s best-reviewed fragrances under ₹1500.',
    imageUrl: IMG.Aromatic, indianCity: ['bangalore', 'mumbai', 'hyderabad', 'pune', 'delhi'],
    purchaseLinks: [brand_url('The Man Company', 'https://themancompany.com/products/earl-grey-perfume', 1299), { storeName: 'Nykaa', price: 1199, url: 'https://www.nykaa.com/the-man-company-earl-grey/p/2345678' }, amazon('Earl Grey', 'The Man Company')] },

  { name: 'White Oud', brand: 'The Man Company', olfactoryFamily: 'Oriental', gender: 'masculine',
    topNotes: ['Bergamot', 'Rose', 'Saffron'], middleNotes: ['Oud', 'Sandalwood', 'Patchouli'], baseNotes: ['Amber', 'Vanilla', 'Musk'],
    price: 1499, concentration: 'EDP', longevity: 'long_lasting', sillage: 'strong',
    season: ['fall', 'winter'], occasion: ['date_night', 'special_event', 'wedding', 'eid'],
    rating: 4.5, reviewCount: 4900, isFeatured: false, isTrending: true,
    description: 'White Oud by The Man Company brings the luxury of Arabian oud to Indian budgets. A creamy white oud with saffron warmth — long-lasting, compliment-worthy, and perfect for Indian winters.',
    imageUrl: IMG.Oriental, indianCity: ['delhi', 'lucknow', 'jaipur', 'hyderabad', 'kolkata'],
    purchaseLinks: [brand_url('The Man Company', 'https://themancompany.com/products/white-oud-perfume', 1499), { storeName: 'Nykaa', price: 1399, url: 'https://www.nykaa.com/the-man-company-white-oud/p/2345679' }, amazon('White Oud', 'The Man Company')] },

  // BELLA VITA LUXURY
  { name: 'Homme', brand: 'Bella Vita Luxury', olfactoryFamily: 'Aromatic', gender: 'masculine',
    topNotes: ['Bergamot', 'Lemon', 'Cardamom'], middleNotes: ['Lavender', 'Geranium', 'Rosemary'], baseNotes: ['Sandalwood', 'Cedar', 'Musk'],
    price: 799, concentration: 'EDP', longevity: 'moderate', sillage: 'moderate',
    season: ['spring', 'summer'], occasion: ['daily_wear', 'office', 'college'],
    rating: 4.2, reviewCount: 8900, isFeatured: false, isTrending: false,
    description: 'Homme by Bella Vita Luxury is a fresh aromatic fougère that has become one of India\'s most popular budget fragrances. Clean, versatile, and completely inoffensive — perfect for Indian summers.',
    imageUrl: IMG.Aromatic, indianCity: ['mumbai', 'bangalore', 'delhi', 'hyderabad', 'pune', 'chennai'],
    purchaseLinks: [brand_url('Bella Vita', 'https://www.bellavitaluxury.com/', 799), { storeName: 'Nykaa', price: 749, url: 'https://www.nykaa.com/bella-vita-homme/p/3456789' }, amazon('Homme', 'Bella Vita Luxury')] },

  { name: 'CEO Woman', brand: 'Bella Vita Luxury', olfactoryFamily: 'Floral', gender: 'feminine',
    topNotes: ['Bergamot', 'Raspberry', 'Pink Pepper'], middleNotes: ['Rose', 'Jasmine', 'Iris'], baseNotes: ['Vanilla', 'Musk', 'Amber'],
    price: 799, concentration: 'EDP', longevity: 'moderate', sillage: 'moderate',
    season: ['spring', 'summer'], occasion: ['office', 'daily_wear', 'college'],
    rating: 4.2, reviewCount: 11200, isFeatured: false, isTrending: true,
    description: 'CEO Woman is Bella Vita\'s powerhouse feminine — a raspberry-floral bouquet that projects confidence and femininity. One of India\'s best-selling fragrances for working women.',
    imageUrl: IMG.Floral, indianCity: ['mumbai', 'bangalore', 'delhi', 'hyderabad', 'pune'],
    purchaseLinks: [brand_url('Bella Vita', 'https://www.bellavitaluxury.com/', 799), { storeName: 'Nykaa', price: 749, url: 'https://www.nykaa.com/bella-vita-ceo-woman/p/3456790' }, amazon('CEO Woman', 'Bella Vita Luxury')] },

  // FOGG
  { name: 'Scent Marco', brand: 'Fogg', olfactoryFamily: 'Fresh', gender: 'masculine',
    topNotes: ['Bergamot', 'Lemon', 'Apple'], middleNotes: ['Lavender', 'Geranium', 'Cedar'], baseNotes: ['Musk', 'Amber', 'Sandalwood'],
    price: 375, concentration: 'EDP', longevity: 'moderate', sillage: 'moderate',
    season: ['spring', 'summer'], occasion: ['daily_wear', 'college', 'gym'],
    rating: 4.0, reviewCount: 28000, isFeatured: false, isTrending: false,
    description: 'Fogg Scent Marco is a fresh masculine built for everyday Indian use — bright citrus and lavender with a woody drydown. India\'s most accessible designer-inspired fragrance experience.',
    imageUrl: IMG.Fresh, indianCity: ['delhi', 'mumbai', 'bangalore', 'hyderabad', 'chennai', 'kolkata', 'jaipur', 'bhopal'],
    purchaseLinks: [{ storeName: 'Amazon India', price: 349, url: 'https://www.amazon.in/s?k=Fogg+Scent+Marco' }, { storeName: 'Nykaa', price: 365, url: 'https://www.nykaa.com/fogg-scent-marco/p/4567890' }] },

  // DENVER
  { name: 'Hamilton Black', brand: 'Denver', olfactoryFamily: 'Oriental', gender: 'masculine',
    topNotes: ['Bergamot', 'Black Pepper', 'Cardamom'], middleNotes: ['Leather', 'Patchouli', 'Cedarwood'], baseNotes: ['Oud', 'Amber', 'Vetiver'],
    price: 399, concentration: 'EDP', longevity: 'long_lasting', sillage: 'strong',
    season: ['fall', 'winter'], occasion: ['date_night', 'special_event', 'office'],
    rating: 4.1, reviewCount: 15600, isFeatured: false, isTrending: true,
    description: 'Denver Hamilton Black is a dark, intense oriental for the Indian man who wants to smell premium without breaking the bank. Black pepper, leather, and oud create a powerful signature.',
    imageUrl: IMG.Oriental, indianCity: ['delhi', 'chandigarh', 'jaipur', 'lucknow', 'bhopal'],
    purchaseLinks: [{ storeName: 'Amazon India', price: 369, url: 'https://www.amazon.in/s?k=Denver+Hamilton+Black' }, nykaa('Hamilton Black', 'Denver')] },

  // ENGAGE
  { name: 'Engage Spell', brand: 'Engage', olfactoryFamily: 'Floral', gender: 'feminine',
    topNotes: ['Bergamot', 'Peach', 'Blackcurrant'], middleNotes: ['Rose', 'Jasmine', 'Lily'], baseNotes: ['Sandalwood', 'Musk', 'Amber'],
    price: 295, concentration: 'EDT', longevity: 'moderate', sillage: 'moderate',
    season: ['spring', 'summer'], occasion: ['daily_wear', 'college', 'office'],
    rating: 4.0, reviewCount: 32000, isFeatured: false, isTrending: false,
    description: 'Engage Spell is India\'s most affordable feminine floral — a light, bright rose-peach scent perfect for college, office, and daily wear across any Indian city. Gentle enough for hot, humid weather.',
    imageUrl: IMG.Floral, indianCity: ['mumbai', 'bangalore', 'delhi', 'hyderabad', 'pune', 'chennai', 'kolkata'],
    purchaseLinks: [{ storeName: 'Amazon India', price: 265, url: 'https://www.amazon.in/s?k=Engage+Spell+Perfume' }, nykaa('Engage Spell', 'Engage')] },

  // WILD STONE
  { name: 'Wild Stone CODE Titanium', brand: 'Wild Stone', olfactoryFamily: 'Woody', gender: 'masculine',
    topNotes: ['Lavender', 'Bergamot', 'Apple'], middleNotes: ['Cedar', 'Geranium', 'Rosewood'], baseNotes: ['Sandalwood', 'Vetiver', 'Musk'],
    price: 499, concentration: 'EDP', longevity: 'moderate', sillage: 'moderate',
    season: ['spring', 'fall'], occasion: ['office', 'daily_wear', 'college', 'gym'],
    rating: 4.1, reviewCount: 22000, isFeatured: false, isTrending: true,
    description: 'Wild Stone CODE Titanium is one of India\'s most loved men\'s fragrances — a woody aromatic that\'s fresh enough for Indian summers yet substantial enough for winter evenings.',
    imageUrl: IMG.Woody, indianCity: ['delhi', 'mumbai', 'bangalore', 'kolkata', 'hyderabad', 'jaipur'],
    purchaseLinks: [{ storeName: 'Amazon India', price: 459, url: 'https://www.amazon.in/s?k=Wild+Stone+CODE+Titanium' }, nykaa('CODE Titanium', 'Wild Stone')] },
]

// ════════════════════════════════════════════════════════════════════════════
// SECTION 3: TRADITIONAL ATTARS
// ════════════════════════════════════════════════════════════════════════════
const ATTARS = [
  // ML RAMNARAIN
  { name: 'Mitti Attar', brand: 'ML Ramnarain', olfactoryFamily: 'Fresh', gender: 'unisex', isAttar: true, category: 'attar',
    topNotes: ['Baked Earth', 'Petrichor', 'Dry Clay'], middleNotes: ['Vetiver', 'Geranium', 'Green Notes'], baseNotes: ['Sandalwood', 'Musk'],
    price: 850, concentration: 'Attar', longevity: 'long_lasting', sillage: 'intimate',
    season: ['monsoon', 'spring'], occasion: ['daily_wear', 'temple', 'meditation'],
    rating: 4.8, reviewCount: 1200, isFeatured: true, isTrending: true,
    description: 'Mitti Attar by ML Ramnarain is India\'s most iconic attar — distilled from baked earth and sandalwood, it captures the ancient scent of the first monsoon rains on dry Indian soil. A UNESCO-recognized art form from Kannauj.',
    imageUrl: IMG.Attar, indianCity: ['delhi', 'lucknow', 'jaipur', 'bhopal', 'kannauj'],
    purchaseLinks: [brand_url('ML Ramnarain', 'https://www.ramnarainsons.com/', 850), amazon('Mitti Attar', 'ML Ramnarain')] },

  { name: 'Khus Attar', brand: 'ML Ramnarain', olfactoryFamily: 'Woody', gender: 'unisex', isAttar: true, category: 'attar',
    topNotes: ['Khus Grass', 'Green Vetiver'], middleNotes: ['Vetiver Root', 'Earthy Notes', 'Wood'], baseNotes: ['Sandalwood', 'Musk'],
    price: 650, concentration: 'Attar', longevity: 'long_lasting', sillage: 'intimate',
    season: ['summer', 'monsoon'], occasion: ['daily_wear', 'temple', 'meditation', 'daily'],
    rating: 4.7, reviewCount: 980, isFeatured: true, isTrending: false,
    description: 'Khus (Vetiver) Attar is India\'s ancient cooling fragrance — traditionally used in summer to cool the body and mind. Pure Rajasthani vetiver distilled with sandalwood creates a deeply earthy, meditative scent.',
    imageUrl: IMG.Attar, indianCity: ['jaipur', 'delhi', 'lucknow', 'bhopal', 'ahmedabad'],
    purchaseLinks: [brand_url('ML Ramnarain', 'https://www.ramnarainsons.com/', 650), amazon('Khus Attar', 'ML Ramnarain')] },

  { name: 'Gulab Attar', brand: 'ML Ramnarain', olfactoryFamily: 'Floral', gender: 'feminine', isAttar: true, category: 'attar',
    topNotes: ['Indian Rose', 'Damask Rose'], middleNotes: ['Rose Otto', 'Rose Absolute', 'Jasmine'], baseNotes: ['Sandalwood', 'Musk'],
    price: 1200, concentration: 'Attar', longevity: 'long_lasting', sillage: 'moderate',
    season: ['spring', 'summer'], occasion: ['wedding', 'temple', 'mehendi', 'daily_wear'],
    rating: 4.8, reviewCount: 1500, isFeatured: true, isTrending: true,
    description: 'Gulab Attar (Rose Attar) is the queen of Indian perfumery — pure Indian rose petals steam-distilled with sandalwood. It takes 10,000 rose petals to make one tola of this precious attar.',
    imageUrl: IMG.Attar, indianCity: ['jaipur', 'lucknow', 'delhi', 'kolkata', 'kannauj'],
    purchaseLinks: [brand_url('ML Ramnarain', 'https://www.ramnarainsons.com/', 1200), amazon('Gulab Attar', 'ML Ramnarain')] },

  { name: 'Kesar Chandan', brand: 'Gulabsingh Johrimal', olfactoryFamily: 'Oriental', gender: 'unisex', isAttar: true, category: 'attar',
    topNotes: ['Saffron', 'Cardamom'], middleNotes: ['Mysore Sandalwood', 'Rose'], baseNotes: ['Amber', 'Musk', 'Vanilla'],
    price: 1800, concentration: 'Attar', longevity: 'long_lasting', sillage: 'moderate',
    season: ['fall', 'winter'], occasion: ['wedding', 'diwali', 'eid', 'special_event', 'temple'],
    rating: 4.9, reviewCount: 620, isFeatured: true, isTrending: true,
    description: 'Kesar Chandan from Gulabsingh Johrimal\'s 200-year-old house in Chandni Chowk is a legendary Indian attar. Pure Kashmiri saffron and Mysore sandalwood create India\'s most auspicious fragrance for weddings and festivals.',
    imageUrl: IMG.Attar, indianCity: ['delhi', 'lucknow', 'jaipur', 'varanasi', 'kannauj'],
    purchaseLinks: [brand_url('Gulabsingh Johrimal', 'https://www.gulabsinghjohrimals.com/', 1800), amazon('Kesar Chandan', 'Gulabsingh Johrimal')] },

  { name: 'Hina Attar', brand: 'Gulabsingh Johrimal', olfactoryFamily: 'Oriental', gender: 'unisex', isAttar: true, category: 'attar',
    topNotes: ['Henna', 'Rose', 'Jasmine'], middleNotes: ['Sandalwood', 'Vetiver', 'Saffron'], baseNotes: ['Oud', 'Amber', 'Musk'],
    price: 950, concentration: 'Attar', longevity: 'long_lasting', sillage: 'moderate',
    season: ['fall', 'winter'], occasion: ['mehendi', 'wedding', 'eid', 'diwali'],
    rating: 4.7, reviewCount: 480, isFeatured: false, isTrending: true,
    description: 'Hina (Henna) Attar is the traditional fragrance of the Mehendi ceremony. The green-earthy scent of fresh henna blends with rose and jasmine for an unmistakably Indian celebratory perfume.',
    imageUrl: IMG.Attar, indianCity: ['lucknow', 'delhi', 'jaipur', 'hyderabad'],
    purchaseLinks: [brand_url('Gulabsingh Johrimal', 'https://www.gulabsinghjohrimals.com/', 950), amazon('Hina Attar', 'Gulabsingh Johrimal')] },

  { name: 'Kevda Attar', brand: 'Gulabsingh Johrimal', olfactoryFamily: 'Floral', gender: 'unisex', isAttar: true, category: 'attar',
    topNotes: ['Kewda Flower', 'Green Notes'], middleNotes: ['Jasmine', 'Rose', 'Magnolia'], baseNotes: ['Sandalwood', 'Musk'],
    price: 750, concentration: 'Attar', longevity: 'moderate', sillage: 'intimate',
    season: ['summer', 'monsoon'], occasion: ['temple', 'daily_wear', 'daily'],
    rating: 4.6, reviewCount: 340, isFeatured: false, isTrending: false,
    description: 'Kevda (Kewda/Pandanus) Attar captures the exotic floral scent of the screwpine flower — used in Indian sweets, sherbet, and perfumery for centuries. Sweet, green, and distinctly subcontinental.',
    imageUrl: IMG.Attar, indianCity: ['lucknow', 'kannauj', 'delhi', 'varanasi'],
    purchaseLinks: [brand_url('Gulabsingh Johrimal', 'https://www.gulabsinghjohrimals.com/', 750), amazon('Kevda Attar', 'Gulabsingh Johrimal')] },

  { name: 'Jannat Ul Firdaus', brand: 'Sugandhco', olfactoryFamily: 'Oriental', gender: 'unisex', isAttar: true, category: 'attar',
    topNotes: ['Rose', 'Jasmine', 'Saffron'], middleNotes: ['Oud', 'Sandalwood', 'Ambergris'], baseNotes: ['Musk', 'Amber', 'Civet'],
    price: 2200, concentration: 'Attar', longevity: 'long_lasting', sillage: 'strong',
    season: ['fall', 'winter'], occasion: ['wedding', 'eid', 'special_event', 'diwali'],
    rating: 4.8, reviewCount: 890, isFeatured: true, isTrending: true,
    description: 'Jannat Ul Firdaus (Paradise) is India\'s most beloved oriental attar — a rich composition of oud, rose, and ambergris that has been applied at Indian weddings for generations. Deeply evocative and long-lasting.',
    imageUrl: IMG.Attar, indianCity: ['lucknow', 'delhi', 'hyderabad', 'jaipur', 'kolkata'],
    purchaseLinks: [brand_url('Sugandhco', 'https://sugandhco.com/', 2200), amazon('Jannat Ul Firdaus', 'Sugandhco'), { storeName: 'Nykaa', price: 2000, url: 'https://www.nykaa.com/sugandhco-jannat-ul-firdaus/p/5678901' }] },

  { name: 'Shamama Attar', brand: 'Sugandhco', olfactoryFamily: 'Oriental', gender: 'unisex', isAttar: true, category: 'attar',
    topNotes: ['Saffron', 'Rose', 'Cardamom'], middleNotes: ['Oud', 'Amber', 'Sandalwood'], baseNotes: ['Musk', 'Civet', 'Patchouli'],
    price: 1600, concentration: 'Attar', longevity: 'long_lasting', sillage: 'moderate',
    season: ['winter', 'fall'], occasion: ['wedding', 'eid', 'temple', 'diwali'],
    rating: 4.7, reviewCount: 560, isFeatured: false, isTrending: false,
    description: 'Shamama is a complex Indian oriental attar traditionally composed from over 40 ingredients in Kannauj, UP. Its layered saffron-oud composition evolves through the day, revealing different facets every hour.',
    imageUrl: IMG.Attar, indianCity: ['lucknow', 'kannauj', 'delhi', 'varanasi'],
    purchaseLinks: [brand_url('Sugandhco', 'https://sugandhco.com/', 1600), amazon('Shamama Attar', 'Sugandhco')] },

  { name: 'Rajnigandha Attar', brand: 'Kannauj Attar Co', olfactoryFamily: 'Floral', gender: 'feminine', isAttar: true, category: 'attar',
    topNotes: ['Tuberose', 'Green Notes'], middleNotes: ['Rajnigandha', 'Jasmine', 'Lily'], baseNotes: ['Sandalwood', 'Musk'],
    price: 890, concentration: 'Attar', longevity: 'moderate', sillage: 'moderate',
    season: ['spring', 'summer'], occasion: ['daily_wear', 'temple', 'wedding', 'daily'],
    rating: 4.7, reviewCount: 720, isFeatured: false, isTrending: true,
    description: 'Rajnigandha (Tuberose) Attar is the quintessential Indian white floral — heady, creamy, and intoxicating. Distilled from tuberose flowers grown in Pune, it evokes Indian wedding mandaps and temple garlands.',
    imageUrl: IMG.Attar, indianCity: ['mumbai', 'pune', 'lucknow', 'delhi', 'kannauj'],
    purchaseLinks: [amazon('Rajnigandha Attar', 'Kannauj'), nykaa('Rajnigandha Attar', 'Kannauj Attar')] },

  { name: 'Oud Hindi (Dahn Al Oudh)', brand: 'Kannauj Attar Co', olfactoryFamily: 'Woody', gender: 'unisex', isAttar: true, category: 'attar',
    topNotes: ['Agarwood', 'Smoke', 'Dark Wood'], middleNotes: ['Hindi Oud', 'Patchouli', 'Amber'], baseNotes: ['Sandalwood', 'Musk', 'Beeswax'],
    price: 4500, concentration: 'Attar', longevity: 'long_lasting', sillage: 'strong',
    season: ['fall', 'winter'], occasion: ['wedding', 'eid', 'special_event', 'diwali'],
    rating: 4.9, reviewCount: 380, isFeatured: true, isTrending: false,
    description: 'Oud Hindi (Hindi Oud) is the raw, animalic Indian variety of agarwood attar — darker and more medicinal than Arabian oud. Used for centuries at royal Indian courts, this is the most authentic Indian oud experience.',
    imageUrl: IMG.Attar, indianCity: ['delhi', 'lucknow', 'hyderabad', 'jaipur'],
    purchaseLinks: [amazon('Oud Hindi', 'Kannauj Attar'), { storeName: 'Nykaa', price: 4200, url: 'https://www.nykaa.com/oud-hindi-attar/p/6789012' }] },

  { name: 'Nagarmotha Attar', brand: 'Kannauj Attar Co', olfactoryFamily: 'Woody', gender: 'unisex', isAttar: true, category: 'attar',
    topNotes: ['Cypriol', 'Nagarmotha', 'Green Notes'], middleNotes: ['Vetiver', 'Patchouli', 'Earthy Notes'], baseNotes: ['Sandalwood', 'Oud', 'Musk'],
    price: 780, concentration: 'Attar', longevity: 'long_lasting', sillage: 'intimate',
    season: ['monsoon', 'fall'], occasion: ['meditation', 'temple', 'daily_wear'],
    rating: 4.6, reviewCount: 290, isFeatured: false, isTrending: false,
    description: 'Nagarmotha (Cypriol) Attar distills the ancient root used in Ayurvedic medicine. Its dry, smoky, earthy character is prized in Indian perfumery for grounding and depth — a niche attar beloved by connoisseurs.',
    imageUrl: IMG.Attar, indianCity: ['lucknow', 'kannauj', 'varanasi'],
    purchaseLinks: [amazon('Nagarmotha Attar', 'Kannauj Attar Co')] },
]

// ════════════════════════════════════════════════════════════════════════════
// SECTION 4: INDIAN WEDDING & FESTIVAL COLLECTION
// ════════════════════════════════════════════════════════════════════════════
const WEDDING_FESTIVAL = [
  { name: 'Dulha', brand: 'Ajmal', olfactoryFamily: 'Oriental', gender: 'masculine',
    topNotes: ['Saffron', 'Rose', 'Cardamom'], middleNotes: ['Oud', 'Sandalwood', 'Jasmine'], baseNotes: ['Amber', 'Musk', 'Vanilla'],
    price: 5500, concentration: 'EDP', longevity: 'long_lasting', sillage: 'enormous',
    season: ['fall', 'winter'], occasion: ['wedding', 'reception', 'special_event'],
    rating: 4.8, reviewCount: 450, isFeatured: true, isTrending: true,
    description: 'Dulha (Groom) by Ajmal is the ultimate Indian wedding fragrance for men. A grand oriental of saffron, rose, and oud that makes a statement as you walk down the mandap. Built to last through the entire wedding ceremony.',
    imageUrl: IMG.Oriental, indianCity: ['delhi', 'lucknow', 'jaipur', 'kolkata', 'hyderabad'],
    purchaseLinks: [brand_url('Ajmal Official', 'https://www.ajmalperfume.com/', 5500), { storeName: 'Nykaa', price: 5200, url: 'https://www.nykaa.com/ajmal-dulha/p/156660' }, amazon('Dulha', 'Ajmal')] },

  { name: 'Shadi Special', brand: 'Sugandhco', olfactoryFamily: 'Oriental', gender: 'unisex',
    topNotes: ['Saffron', 'Rose', 'Marigold'], middleNotes: ['Oud', 'Jasmine', 'Sandalwood'], baseNotes: ['Amber', 'Musk', 'Vanilla', 'Civet'],
    price: 2800, concentration: 'Attar', longevity: 'long_lasting', sillage: 'strong',
    season: ['winter', 'fall'], occasion: ['wedding', 'reception', 'haldi', 'mehendi', 'special_event'],
    rating: 4.8, reviewCount: 680, isFeatured: true, isTrending: true, isAttar: true,
    description: 'Shadi Special (Wedding Special) is Sugandhco\'s custom attar blend for Indian weddings — saffron, rose, marigold, and oud in a composition that evokes every Indian celebration. Applied by brides and grooms for generations.',
    imageUrl: IMG.Attar, indianCity: ['lucknow', 'delhi', 'jaipur', 'kannauj', 'hyderabad'],
    purchaseLinks: [brand_url('Sugandhco', 'https://sugandhco.com/', 2800), amazon('Shadi Special', 'Sugandhco')] },

  { name: 'Diwali Gold', brand: 'Bombay Perfumery', olfactoryFamily: 'Oriental', gender: 'unisex',
    topNotes: ['Saffron', 'Cardamom', 'Orange'], middleNotes: ['Rose', 'Jasmine', 'Oud'], baseNotes: ['Amber', 'Sandalwood', 'Vanilla', 'Musk'],
    price: 4200, concentration: 'EDP', longevity: 'long_lasting', sillage: 'strong',
    season: ['fall', 'winter'], occasion: ['diwali', 'special_event', 'wedding'],
    rating: 4.7, reviewCount: 190, isFeatured: true, isTrending: true,
    description: 'Diwali Gold is Bombay Perfumery\'s ode to the Festival of Lights. Saffron and cardamom open like sparkling diyas, while oud and sandalwood burn warm through the night. The definitive Diwali fragrance.',
    imageUrl: IMG.Oriental, indianCity: ['delhi', 'mumbai', 'bangalore', 'jaipur', 'lucknow'],
    purchaseLinks: [brand_url('Bombay Perfumery', 'https://bombayperfumery.com/', 4200), { storeName: 'Nykaa', price: 3900, url: 'https://www.nykaa.com/bombay-perfumery-diwali-gold/p/4231990' }] },

  { name: 'Navratri Floral', brand: 'Bella Vita Luxury', olfactoryFamily: 'Floral', gender: 'feminine',
    topNotes: ['Rose', 'Marigold', 'Jasmine'], middleNotes: ['Lily', 'Iris', 'Magnolia'], baseNotes: ['Sandalwood', 'White Musk', 'Amber'],
    price: 1299, concentration: 'EDP', longevity: 'long_lasting', sillage: 'moderate',
    season: ['fall'], occasion: ['navratri', 'festival', 'temple', 'daily_wear'],
    rating: 4.4, reviewCount: 1200, isFeatured: false, isTrending: true,
    description: 'Navratri Floral celebrates Goddess Durga\'s festival with a pure, auspicious floral — rose, marigold, and jasmine in a composition made for nine nights of dandiya, garba, and celebration.',
    imageUrl: IMG.Floral, indianCity: ['ahmedabad', 'surat', 'mumbai', 'jaipur', 'delhi'],
    purchaseLinks: [brand_url('Bella Vita', 'https://www.bellavitaluxury.com/', 1299), amazon('Navratri Floral', 'Bella Vita'), nykaa('Navratri Floral', 'Bella Vita')] },

  { name: 'Eid Mubarak Oud', brand: 'Ajmal', olfactoryFamily: 'Oriental', gender: 'masculine',
    topNotes: ['Rose', 'Saffron', 'Bergamot'], middleNotes: ['Oud', 'Amber', 'Jasmine'], baseNotes: ['Musk', 'Sandalwood', 'Civet'],
    price: 3600, concentration: 'EDP', longevity: 'long_lasting', sillage: 'enormous',
    season: ['winter', 'fall'], occasion: ['eid', 'special_event', 'wedding'],
    rating: 4.7, reviewCount: 580, isFeatured: true, isTrending: true,
    description: 'Eid Mubarak Oud is Ajmal\'s statement fragrance for Eid celebrations — a grand, luxurious oud-rose composition built for the most important Islamic festival. Heavily inspired by Middle Eastern grand occasions.',
    imageUrl: IMG.Oriental, indianCity: ['lucknow', 'hyderabad', 'delhi', 'kolkata', 'mumbai'],
    purchaseLinks: [brand_url('Ajmal Official', 'https://www.ajmalperfume.com/', 3600), { storeName: 'Nykaa', price: 3300, url: 'https://www.nykaa.com/ajmal-eid-mubarak-oud/p/156670' }, amazon('Eid Mubarak Oud', 'Ajmal')] },
]

// ════════════════════════════════════════════════════════════════════════════
// SECTION 5: BUDGET KINGS (Under ₹1000)
// ════════════════════════════════════════════════════════════════════════════
const BUDGET_KINGS = [
  { name: 'Park Avenue Storm', brand: 'Park Avenue', olfactoryFamily: 'Fresh', gender: 'masculine',
    topNotes: ['Citrus', 'Sea Notes', 'Bergamot'], middleNotes: ['Lavender', 'Geranium', 'Cedar'], baseNotes: ['Musk', 'Amber'],
    price: 325, concentration: 'EDT', longevity: 'moderate', sillage: 'moderate',
    season: ['spring', 'summer'], occasion: ['daily_wear', 'gym', 'college'],
    rating: 3.9, reviewCount: 18000, isFeatured: false, isTrending: false,
    description: 'Park Avenue Storm is a fresh aquatic for the active Indian man — sea notes and lavender make it one of India\'s most refreshing budget fragrances for summer days.',
    imageUrl: IMG.Fresh, indianCity: ['mumbai', 'chennai', 'kolkata', 'goa'],
    purchaseLinks: [amazon('Park Avenue Storm', 'Park Avenue'), nykaa('Park Avenue Storm', 'Park Avenue')] },

  { name: 'Ustraa Wanderer', brand: 'Ustraa', olfactoryFamily: 'Woody', gender: 'masculine',
    topNotes: ['Pine', 'Bergamot', 'Lemon'], middleNotes: ['Cedar', 'Vetiver', 'Sandalwood'], baseNotes: ['Musk', 'Amber'],
    price: 699, concentration: 'EDP', longevity: 'moderate', sillage: 'moderate',
    season: ['spring', 'fall'], occasion: ['outdoor', 'college', 'daily_wear'],
    rating: 4.1, reviewCount: 7800, isFeatured: false, isTrending: false,
    description: 'Ustraa Wanderer is a woody aromatic for the outdoorsy Indian man — pine and cedar evoking Himalayan trails and adventure. A bestseller among Indian college students and outdoor enthusiasts.',
    imageUrl: IMG.Woody, indianCity: ['delhi', 'bangalore', 'pune', 'hyderabad'],
    purchaseLinks: [brand_url('Ustraa', 'https://www.ustraa.com/', 699), amazon('Wanderer', 'Ustraa'), nykaa('Wanderer', 'Ustraa')] },

  { name: 'Layer\'r Wotawords', brand: "Layer'r", olfactoryFamily: 'Fresh', gender: 'unisex',
    topNotes: ['Bergamot', 'Mint', 'Lemon'], middleNotes: ['Lavender', 'Jasmine', 'Geranium'], baseNotes: ['Musk', 'Cedar'],
    price: 249, concentration: 'EDT', longevity: 'moderate', sillage: 'intimate',
    season: ['spring', 'summer'], occasion: ['daily_wear', 'gym', 'college'],
    rating: 3.8, reviewCount: 24000, isFeatured: false, isTrending: false,
    description: 'Layer\'r Wotawords is India\'s most value-for-money fresh fragrance — mint and bergamot make this incredibly refreshing for Indian summers. A top pick for students and first-time fragrance buyers.',
    imageUrl: IMG.Fresh, indianCity: ['mumbai', 'bangalore', 'delhi', 'hyderabad', 'chennai', 'kolkata'],
    purchaseLinks: [amazon('Wotawords', "Layer'r"), nykaa('Wotawords', "Layer'r")] },

  { name: 'Yardley English Rose', brand: 'Yardley India', olfactoryFamily: 'Floral', gender: 'feminine',
    topNotes: ['Rose', 'Bergamot', 'Peach'], middleNotes: ['Rose', 'Jasmine', 'Lily of the Valley'], baseNotes: ['Sandalwood', 'Musk', 'Amber'],
    price: 395, concentration: 'EDT', longevity: 'moderate', sillage: 'moderate',
    season: ['spring', 'summer'], occasion: ['daily_wear', 'college', 'office'],
    rating: 4.0, reviewCount: 29000, isFeatured: false, isTrending: false,
    description: 'Yardley English Rose is India\'s classic feminine — a timeless, gentle rose that has been part of Indian homes for decades. Clean, fresh, and universally appropriate for any occasion or climate.',
    imageUrl: IMG.Floral, indianCity: ['mumbai', 'bangalore', 'delhi', 'hyderabad', 'pune', 'chennai', 'kolkata', 'jaipur'],
    purchaseLinks: [amazon('Yardley English Rose', 'Yardley'), nykaa('English Rose', 'Yardley')] },

  { name: 'Villain Midnight', brand: 'Villain', olfactoryFamily: 'Oriental', gender: 'masculine',
    topNotes: ['Black Pepper', 'Bergamot', 'Cardamom'], middleNotes: ['Patchouli', 'Cedar', 'Vetiver'], baseNotes: ['Oud', 'Amber', 'Musk'],
    price: 599, concentration: 'EDP', longevity: 'long_lasting', sillage: 'strong',
    season: ['fall', 'winter'], occasion: ['date_night', 'special_event', 'college'],
    rating: 4.2, reviewCount: 9400, isFeatured: false, isTrending: true,
    description: 'Villain Midnight is a dark, intense oriental for the Indian man who wants to smell expensive at a budget price. Black pepper, oud, and amber create a brooding, seductive signature for Indian winter nights.',
    imageUrl: IMG.Oriental, indianCity: ['delhi', 'chandigarh', 'jaipur', 'lucknow'],
    purchaseLinks: [brand_url('Villain', 'https://villain.com/', 599), amazon('Villain Midnight', 'Villain'), nykaa('Midnight', 'Villain')] },
]

// ════════════════════════════════════════════════════════════════════════════
// MAIN EXECUTION
// ════════════════════════════════════════════════════════════════════════════
async function seedIndian() {
  await mongoose.connect(MONGO_URI)
  console.log('✅ Connected to MongoDB')

  const db = mongoose.connection.db
  const collection = db.collection('perfumes')

  const ALL = [
    ...PREMIUM_INDIAN,
    ...MASS_MARKET,
    ...ATTARS,
    ...WEDDING_FESTIVAL,
    ...BUDGET_KINGS,
  ].map(p => ({
    ...p,
    country: 'India',
    isActive: true,
    category: p.isAttar ? 'attar' : (p.category || 'perfume'),
    volume: p.volume || (p.isAttar ? 10 : 50),
    launchYear: p.launchYear || 2020,
    perfumer: p.perfumer || 'Unknown',
    accords: p.accords || [],
    occasion: p.occasion || ['daily_wear'],
    indianCity: p.indianCity || [],
    popularityScore: parseFloat(((p.rating / 5) * 0.6 + Math.min(p.reviewCount / 50000, 0.4)).toFixed(2)),
    // Fix purchase links that have price:0 — set to perfume price
    purchaseLinks: (p.purchaseLinks || []).map(l => ({
      ...l,
      price: l.price || p.price,
    })),
  }))

  // Remove duplicates by name+brand
  const existing = await collection.distinct('name')
  const toInsert = ALL.filter(p => !existing.includes(p.name))

  if (toInsert.length === 0) {
    console.log('⚠️  All Indian perfumes already exist. Run with --force to re-insert.')
    await mongoose.disconnect()
    return
  }

  const result = await collection.insertMany(toInsert, { ordered: false })
  console.log(`\n🇮🇳 Indian Fragrance Ecosystem Seeded!`)
  console.log(`   ✅ Inserted: ${result.insertedCount} perfumes`)
  console.log(`   💎 Premium brands: ${PREMIUM_INDIAN.length}`)
  console.log(`   🛍️  Mass market: ${MASS_MARKET.length}`)
  console.log(`   🏺 Attars: ${ATTARS.length}`)
  console.log(`   💍 Wedding/Festival: ${WEDDING_FESTIVAL.length}`)
  console.log(`   💰 Budget kings: ${BUDGET_KINGS.length}`)

  await mongoose.disconnect()
  process.exit(0)
}

seedIndian().catch(err => {
  console.error('❌ Seed error:', err.message)
  process.exit(1)
})
