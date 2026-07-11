const mongoose = require('mongoose');

const RecommendationHistorySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    query: {
      topNotes: [String],
      middleNotes: [String],
      baseNotes: [String],
      family: String,
      budget: String,
      longevity: String,
      sillage: String,
      gender: String,
      season: String,
    },
    results: [
      {
        perfume: { type: mongoose.Schema.Types.ObjectId, ref: 'Perfume' },
        hybridScore: Number,
        cosineScore: Number,
        jaccardScore: Number,
        sharedNotes: [String],
        rank: Number,
      },
    ],
    sessionId: { type: String },
  },
  { timestamps: true }
);

RecommendationHistorySchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('RecommendationHistory', RecommendationHistorySchema);
