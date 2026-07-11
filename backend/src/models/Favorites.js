const mongoose = require('mongoose');

const FavoriteSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    perfume: { type: mongoose.Schema.Types.ObjectId, ref: 'Perfume', required: true },
  },
  { timestamps: true }
);

FavoriteSchema.index({ user: 1, perfume: 1 }, { unique: true });
FavoriteSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Favorite', FavoriteSchema);
