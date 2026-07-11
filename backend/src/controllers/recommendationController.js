const axios = require('axios');
const Perfume = require('../models/Perfume');
const RecommendationHistory = require('../models/RecommendationHistory');
const logger = require('../utils/logger');

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8000';

// @desc    Get recommendations from ML service
// @route   POST /api/recommendations
// @access  Public (saves history if authenticated)
const getRecommendations = async (req, res, next) => {
  try {
    const {
      topNotes = [], middleNotes = [], baseNotes = [],
      family = '', budget = '', longevity = '', sillage = '',
      gender = '', season = '', excludeId = null,
      // India Edition
      city = '', occasion = '', preferIndian = false, preferAttar = false,
    } = req.body;

    if (topNotes.length === 0 && middleNotes.length === 0 && baseNotes.length === 0 && !family) {
      return res.status(400).json({
        success: false,
        message: 'Please provide at least one note or fragrance family',
      });
    }

    // Call ML microservice
    let mlResponse;
    try {
      mlResponse = await axios.post(`${ML_SERVICE_URL}/recommend`, {
        top_notes: topNotes,
        middle_notes: middleNotes,
        base_notes: baseNotes,
        family,
        budget: budget !== undefined && budget !== '' ? String(budget) : '',
        longevity,
        sillage,
        gender,
        season,
        exclude_id: excludeId || null,
        limit: 20,
        // India Edition
        city: city || '',
        occasion: occasion || '',
        prefer_indian: preferIndian || false,
        prefer_attar: preferAttar || false,
      }, { timeout: 15000 });
    } catch (mlError) {
      logger.error(`ML Service error: ${mlError.message}`);
      // Graceful fallback: simple MongoDB query with progressive relaxation
      return fallbackRecommendations(req, res, { topNotes, middleNotes, baseNotes, family, budget, longevity, sillage, gender });
    }

    const recommendations = mlResponse.data.recommendations;

    // Enrich with full Perfume documents
    const perfumeIds = recommendations
      .map((r) => r.perfume_id)
      .filter((pid) => !excludeId || pid !== excludeId);
    const perfumes = await Perfume.find({ _id: { $in: perfumeIds }, isActive: { $ne: false } }).select('-metadataSoup');

    const enriched = recommendations.map((rec) => {
      const perfume = perfumes.find((p) => p._id.toString() === rec.perfume_id);
      if (!perfume) return null;
      return {
        ...perfume.toJSON(),
        hybridScore: rec.hybrid_score,
        cosineScore: rec.cosine_score,
        jaccardScore: rec.jaccard_score,
        sharedNotes: rec.shared_notes,
        matchPercent: rec.match_percent || Math.round(rec.hybrid_score * 100),
        rank: rec.rank,
        reasoning: rec.reasoning,
        purchaseLinks: perfume.purchaseLinks || [],
      };
    }).filter(Boolean);

    // Save to history if user is authenticated
    if (req.user) {
      await RecommendationHistory.create({
        user: req.user._id,
        query: { topNotes, middleNotes, baseNotes, family, budget, longevity, sillage, gender, season },
        results: enriched.map((r) => ({
          perfume: r._id,
          hybridScore: r.hybridScore,
          cosineScore: r.cosineScore,
          jaccardScore: r.jaccardScore,
          sharedNotes: r.sharedNotes,
          rank: r.rank,
        })),
      });
    }

    res.status(200).json({
      success: true,
      count: enriched.length,
      data: enriched,
      query: { topNotes, middleNotes, baseNotes, family, budget, longevity, sillage, gender, season },
    });
  } catch (error) {
    next(error);
  }
};

// Fallback when ML service is unavailable
const fallbackRecommendations = async (req, res, params) => {
  const { topNotes, middleNotes, baseNotes, family, gender } = params;
  let query = { isActive: { $ne: false } };

  // Progressive relaxation in pure Mongo
  if (family) query.olfactoryFamily = family;
  if (gender && gender !== 'any') query.gender = { $in: [gender, 'unisex'] };

  let perfumes = await Perfume.find(query).sort('-rating -popularityScore').limit(20).select('-metadataSoup');

  // If too restrictive, widen
  if (perfumes.length < 5) {
    perfumes = await Perfume.find({ isActive: { $ne: false } }).sort('-rating').limit(20).select('-metadataSoup');
  }

  const topNotesArr = topNotes || [];
  const middleNotesArr = middleNotes || [];
  const baseNotesArr = baseNotes || [];

  const enriched = perfumes.map((p, i) => ({
    ...p.toJSON(),
    hybridScore: Math.max(0.3, 0.9 - i * 0.03),
    matchPercent: Math.max(30, 90 - i * 3),
    sharedNotes: [...p.topNotes, ...p.middleNotes, ...p.baseNotes].filter((n) =>
      [...topNotesArr, ...middleNotesArr, ...baseNotesArr].includes(n)
    ),
    rank: i + 1,
    reasoning: `Recommended based on overall ratings and fragrance profile`,
    purchaseLinks: p.purchaseLinks || [],
  }));

  return res.status(200).json({
    success: true,
    fallback: true,
    count: enriched.length,
    data: enriched,
  });
};

// @desc    Get recommendation history
// @route   GET /api/recommendations/history
// @access  Private
const getHistory = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const history = await RecommendationHistory.find({ user: req.user._id })
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate('results.perfume', 'name brand imageUrl rating price');

    const total = await RecommendationHistory.countDocuments({ user: req.user._id });

    res.status(200).json({
      success: true,
      count: history.length,
      total,
      page: Number(page),
      data: history,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getRecommendations, getHistory };
