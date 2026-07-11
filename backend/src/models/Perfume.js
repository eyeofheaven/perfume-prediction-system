const mongoose = require('mongoose');

const PerfumeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Perfume name is required'],
      trim: true,
      index: true,
    },
    brand: {
      type: String,
      required: [true, 'Brand is required'],
      trim: true,
      index: true,
    },
    perfumer: { type: String, default: 'Unknown' },
    description: { type: String, default: '' },
    // Olfactory Classification
    olfactoryFamily: {
      type: String,
      required: true,
      enum: ['Woody', 'Floral', 'Oriental', 'Fresh', 'Aromatic', 'Citrus', 'Fougère', 'Chypre', 'Gourmand', 'Aquatic', 'Spicy', 'Powdery'],
      index: true,
    },
    subFamily: { type: String, default: '' },
    // Notes Pyramid
    topNotes: [{ type: String, index: true }],
    middleNotes: [{ type: String, index: true }],
    baseNotes: [{ type: String, index: true }],
    accords: [{ type: String }],
    // Characteristics
    gender: {
      type: String,
      enum: ['masculine', 'feminine', 'unisex', 'any'],
      default: 'unisex',
      index: true,
    },
    season: [{
      type: String,
      enum: ['spring', 'summer', 'fall', 'winter'],
    }],
    occasion: [{ type: String }],
    longevity: {
      type: String,
      enum: ['weak', 'moderate', 'long_lasting', 'eternal', ''],
      default: 'moderate',
    },
    sillage: {
      type: String,
      enum: ['intimate', 'moderate', 'strong', 'enormous', ''],
      default: 'moderate',
    },
    // Commercial Info
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    priceRange: {
      type: String,
      enum: ['under_1000', '1000_3000', '3000_5000', '5000_plus'],
    },
    concentration: {
      type: String,
      enum: ['EdP', 'EdT', 'EdC', 'Parfum', 'Extrait', 'Cologne', 'EDP', 'EDT'],
      default: 'EDP',
    },
    volume: { type: Number, default: 100 }, // ml
    launchYear: { type: Number },
    // Ratings
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    popularityScore: { type: Number, default: 0 },
    // Media
    imageUrl: { type: String, default: '' },
    // Purchase Links
    purchaseLinks: [
      {
        storeName: String,
        price: Number,
        url: String,
      }
    ],
    // Metadata soup for ML (auto-generated)
    metadataSoup: { type: String, index: 'text' },
    // Admin flags
    isActive: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    isTrending: { type: Boolean, default: false },
    viewCount: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Pre-save: auto-generate priceRange and metadataSoup
PerfumeSchema.pre('save', function (next) {
  // Price range
  if (this.price < 1000) this.priceRange = 'under_1000';
  else if (this.price < 3000) this.priceRange = '1000_3000';
  else if (this.price < 5000) this.priceRange = '3000_5000';
  else this.priceRange = '5000_plus';

  // Metadata soup for ML vectorizer
  const parts = [
    this.name,
    this.brand,
    ...this.topNotes,
    ...this.middleNotes,
    ...this.baseNotes,
    this.olfactoryFamily,
    this.subFamily || '',
    ...(this.accords || []),
    this.gender,
    ...(this.season || []),
    ...(this.occasion || []),
  ];
  this.metadataSoup = parts.join(' ').toLowerCase().replace(/[^a-z0-9 ]/g, '');

  next();
});

// Indexes
PerfumeSchema.index({ name: 'text', brand: 'text', description: 'text', metadataSoup: 'text' });
PerfumeSchema.index({ olfactoryFamily: 1, gender: 1, priceRange: 1 });
PerfumeSchema.index({ rating: -1, popularityScore: -1 });
PerfumeSchema.index({ isFeatured: 1, isTrending: 1 });

module.exports = mongoose.model('Perfume', PerfumeSchema);
