const Perfume = require('../models/Perfume');
const User = require('../models/User');
const RecommendationHistory = require('../models/RecommendationHistory');
const Review = require('../models/Review');

// @desc    Admin dashboard stats
// @route   GET /api/admin/stats
// @access  Admin
const getStats = async (req, res, next) => {
  try {
    const [totalPerfumes, totalUsers, totalRecommendations, totalReviews] = await Promise.all([
      Perfume.countDocuments({ isActive: true }),
      User.countDocuments({ isActive: true }),
      RecommendationHistory.countDocuments(),
      Review.countDocuments(),
    ]);

    // Top families
    const familyStats = await Perfume.aggregate([
      { $group: { _id: '$olfactoryFamily', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    // Most viewed perfumes
    const topPerfumes = await Perfume.find().sort('-viewCount').limit(10).select('name brand viewCount rating');

    // Recent users
    const recentUsers = await User.find().sort('-createdAt').limit(5).select('name email createdAt role');

    // Recommendation trends (last 7 days)
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const recentRecs = await RecommendationHistory.countDocuments({ createdAt: { $gte: sevenDaysAgo } });

    res.status(200).json({
      success: true,
      data: {
        overview: { totalPerfumes, totalUsers, totalRecommendations, totalReviews },
        familyStats,
        topPerfumes,
        recentUsers,
        recentRecs,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create perfume (admin)
// @route   POST /api/admin/perfumes
// @access  Admin
const createPerfume = async (req, res, next) => {
  try {
    const perfume = await Perfume.create(req.body);
    res.status(201).json({ success: true, data: perfume });
  } catch (error) {
    next(error);
  }
};

// @desc    Update perfume (admin)
// @route   PUT /api/admin/perfumes/:id
// @access  Admin
const updatePerfume = async (req, res, next) => {
  try {
    const perfume = await Perfume.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!perfume) return res.status(404).json({ success: false, message: 'Perfume not found' });
    res.status(200).json({ success: true, data: perfume });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete perfume (soft delete)
// @route   DELETE /api/admin/perfumes/:id
// @access  Admin
const deletePerfume = async (req, res, next) => {
  try {
    const perfume = await Perfume.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!perfume) return res.status(404).json({ success: false, message: 'Perfume not found' });
    res.status(200).json({ success: true, message: 'Perfume deactivated successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all users (admin)
// @route   GET /api/admin/users
// @access  Admin
const getUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const query = {};
    if (search) query.$or = [{ name: new RegExp(search, 'i') }, { email: new RegExp(search, 'i') }];

    const users = await User.find(query)
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const total = await User.countDocuments(query);

    res.status(200).json({ success: true, count: users.length, total, data: users });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle user active status
// @route   PATCH /api/admin/users/:id/toggle
// @access  Admin
const toggleUserStatus = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    user.isActive = !user.isActive;
    await user.save({ validateBeforeSave: false });
    res.status(200).json({ success: true, isActive: user.isActive });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStats, createPerfume, updatePerfume, deletePerfume, getUsers, toggleUserStatus };
