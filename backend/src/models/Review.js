const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema(
  {
    perfume: { type: mongoose.Schema.Types.ObjectId, ref: 'Perfume', required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    title: { type: String, maxlength: 200 },
    body: { type: String, maxlength: 2000 },
    longevity: { type: String, enum: ['weak', 'moderate', 'long_lasting', 'eternal'] },
    sillage: { type: String, enum: ['intimate', 'moderate', 'strong', 'enormous'] },
    season: [{ type: String }],
    occasion: [{ type: String }],
    helpful: { type: Number, default: 0 },
    isVerifiedPurchase: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// One review per user per perfume
ReviewSchema.index({ perfume: 1, user: 1 }, { unique: true });

// Update perfume rating on save
ReviewSchema.post('save', async function () {
  const Perfume = mongoose.model('Perfume');
  const stats = await mongoose.model('Review').aggregate([
    { $match: { perfume: this.perfume } },
    { $group: { _id: '$perfume', avgRating: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);
  if (stats.length > 0) {
    await Perfume.findByIdAndUpdate(this.perfume, {
      rating: Math.round(stats[0].avgRating * 10) / 10,
      reviewCount: stats[0].count,
    });
  }
});

module.exports = mongoose.model('Review', ReviewSchema);
