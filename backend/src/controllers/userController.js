const User = require('../models/User');
const Favorite = require('../models/Favorites');
const Perfume = require('../models/Perfume');

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getProfile = async (req, res) => {
  res.status(200).json({ success: true, data: req.user });
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = async (req, res, next) => {
  try {
    const allowedFields = ['name', 'bio', 'avatar', 'favoriteNotes', 'favoriteFamilies', 'genderPreference', 'budgetPreference', 'seasonPreference'];
    const updates = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user favorites
// @route   GET /api/users/favorites
// @access  Private
const getFavorites = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const favorites = await Favorite.find({ user: req.user._id })
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate('perfume', '-metadataSoup');

    const total = await Favorite.countDocuments({ user: req.user._id });
    res.status(200).json({ success: true, count: favorites.length, total, data: favorites });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle favorite
// @route   POST /api/users/favorites/:perfumeId
// @access  Private
const toggleFavorite = async (req, res, next) => {
  try {
    const { perfumeId } = req.params;
    const perfume = await Perfume.findById(perfumeId);
    if (!perfume) return res.status(404).json({ success: false, message: 'Perfume not found' });

    const existing = await Favorite.findOne({ user: req.user._id, perfume: perfumeId });
    if (existing) {
      await existing.deleteOne();
      return res.status(200).json({ success: true, isFavorite: false, message: 'Removed from favorites' });
    }

    await Favorite.create({ user: req.user._id, perfume: perfumeId });
    res.status(201).json({ success: true, isFavorite: true, message: 'Added to favorites' });
  } catch (error) {
    next(error);
  }
};

// @desc    Check if perfume is favorited
// @route   GET /api/users/favorites/:perfumeId/check
// @access  Private
const checkFavorite = async (req, res, next) => {
  try {
    const favorite = await Favorite.findOne({ user: req.user._id, perfume: req.params.perfumeId });
    res.status(200).json({ success: true, isFavorite: !!favorite });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProfile, updateProfile, getFavorites, toggleFavorite, checkFavorite };
