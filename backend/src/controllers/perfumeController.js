const Perfume = require('../models/Perfume');
const Review = require('../models/Review');

// @desc    Get all perfumes (with filtering, search, pagination)
// @route   GET /api/perfumes
// @access  Public
const getPerfumes = async (req, res, next) => {
  try {
    const {
      page = 1, limit = 20, search, family, gender, priceRange,
      longevity, sillage, season, country, sort = '-rating', featured, trending,
    } = req.query;

    const query = { isActive: { $ne: false } };

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } }
      ];
    }
    if (family) query.olfactoryFamily = family;
    if (gender) query.gender = gender;
    if (country) query.country = country;
    if (priceRange) {
      if (priceRange === 'under_1000') query.price = { $lt: 1000 };
      else if (priceRange === '1000_3000') query.price = { $gte: 1000, $lt: 3000 };
      else if (priceRange === '3000_5000') query.price = { $gte: 3000, $lt: 5000 };
      else if (priceRange === '5000_plus') query.price = { $gte: 5000 };
    }
    if (longevity) query.longevity = longevity;
    if (sillage) query.sillage = sillage;
    if (season) query.season = { $in: [season] };
    if (featured === 'true') query.isFeatured = true;
    if (trending === 'true') query.isTrending = true;

    const total = await Perfume.countDocuments(query);
    const perfumes = await Perfume.find(query)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .select('-metadataSoup');

    res.status(200).json({
      success: true,
      count: perfumes.length,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      data: perfumes,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single perfume
// @route   GET /api/perfumes/:id
// @access  Public
const getPerfume = async (req, res, next) => {
  try {
    const perfume = await Perfume.findById(req.params.id).select('-metadataSoup');
    if (!perfume) {
      return res.status(404).json({ success: false, message: 'Perfume not found' });
    }
    // Increment view count
    await Perfume.findByIdAndUpdate(req.params.id, { $inc: { viewCount: 1 } });

    const reviews = await Review.find({ perfume: perfume._id })
      .populate('user', 'name avatar')
      .sort('-createdAt')
      .limit(10);

    res.status(200).json({ success: true, data: perfume, reviews });
  } catch (error) {
    next(error);
  }
};

// @desc    Get trending perfumes
// @route   GET /api/perfumes/trending
// @access  Public
const getTrending = async (req, res, next) => {
  try {
    const perfumes = await Perfume.find({ isTrending: true })
      .sort('-viewCount -rating')
      .limit(12)
      .select('-metadataSoup');
    res.status(200).json({ success: true, data: perfumes });
  } catch (error) {
    next(error);
  }
};

// @desc    Get featured perfumes
// @route   GET /api/perfumes/featured
// @access  Public
const getFeatured = async (req, res, next) => {
  try {
    const perfumes = await Perfume.find({ isFeatured: true })
      .sort('-rating')
      .limit(8)
      .select('-metadataSoup');
    res.status(200).json({ success: true, data: perfumes });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all unique notes
// @route   GET /api/perfumes/notes
// @access  Public
const getAllNotes = async (req, res, next) => {
  try {
    const topNotes = await Perfume.distinct('topNotes');
    const middleNotes = await Perfume.distinct('middleNotes');
    const baseNotes = await Perfume.distinct('baseNotes');
    const allNotes = [...new Set([...topNotes, ...middleNotes, ...baseNotes])].sort();
    res.status(200).json({ success: true, data: { topNotes, middleNotes, baseNotes, allNotes } });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all unique brands
// @route   GET /api/perfumes/brands
// @access  Public
const getBrands = async (req, res, next) => {
  try {
    const brands = await Perfume.distinct('brand');
    res.status(200).json({ success: true, data: brands.sort() });
  } catch (error) {
    next(error);
  }
};

// @desc    Compare two perfumes
// @route   GET /api/perfumes/compare?a=id&b=id
// @access  Public
const comparePerfumes = async (req, res, next) => {
  try {
    const { a, b } = req.query;
    if (!a || !b) {
      return res.status(400).json({ success: false, message: 'Two perfume IDs required' });
    }
    const [perfumeA, perfumeB] = await Promise.all([
      Perfume.findById(a).select('-metadataSoup'),
      Perfume.findById(b).select('-metadataSoup'),
    ]);
    if (!perfumeA || !perfumeB) {
      return res.status(404).json({ success: false, message: 'One or both perfumes not found' });
    }
    // Shared notes analysis
    const allNotesA = new Set([...perfumeA.topNotes, ...perfumeA.middleNotes, ...perfumeA.baseNotes]);
    const allNotesB = new Set([...perfumeB.topNotes, ...perfumeB.middleNotes, ...perfumeB.baseNotes]);
    const sharedNotes = [...allNotesA].filter((n) => allNotesB.has(n));

    res.status(200).json({
      success: true,
      data: { perfumeA, perfumeB, sharedNotes, similarityScore: Math.round((sharedNotes.length / Math.max(allNotesA.size, allNotesB.size)) * 100) },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add review
// @route   POST /api/perfumes/:id/reviews
// @access  Private
const addReview = async (req, res, next) => {
  try {
    const perfume = await Perfume.findById(req.params.id);
    if (!perfume) return res.status(404).json({ success: false, message: 'Perfume not found' });

    const review = await Review.create({ ...req.body, perfume: perfume._id, user: req.user._id });
    res.status(201).json({ success: true, data: review });
  } catch (error) {
    next(error);
  }
};


// @desc    Get Indian fragrance collections
// @route   GET /api/perfumes/indian-collections
// @access  Public
const getIndianCollections = async (req, res, next) => {
  try {
    const base = { isActive: { $ne: false }, country: 'India' };
    const [bestIndian, attars, budget, wedding, trending] = await Promise.all([
      Perfume.find({ ...base, isFeatured: true }).sort('-rating').limit(10).select('-metadataSoup'),
      Perfume.find({ ...base, isAttar: true }).sort('-rating').limit(10).select('-metadataSoup'),
      Perfume.find({ ...base, price: { $lte: 1000 } }).sort('-rating').limit(10).select('-metadataSoup'),
      Perfume.find({ ...base, occasion: { $in: ['wedding', 'diwali', 'eid', 'navratri'] } }).sort('-rating').limit(10).select('-metadataSoup'),
      Perfume.find({ ...base, isTrending: true }).sort('-popularityScore').limit(10).select('-metadataSoup'),
    ]);
    res.status(200).json({
      success: true,
      data: { bestIndian, attars, budget, wedding, trending },
    });
  } catch (error) { next(error); }
};

module.exports = { getPerfumes, getPerfume, getTrending, getFeatured, getAllNotes, getBrands, comparePerfumes, addReview, getIndianCollections };
