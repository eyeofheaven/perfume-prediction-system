const express = require('express');
const router = express.Router();
const { getRecommendations, getHistory } = require('../controllers/recommendationController');
const { protect, optionalAuth } = require('../middleware/auth');
const { recommendationLimiter } = require('../middleware/rateLimiter');

router.post('/', recommendationLimiter, optionalAuth, getRecommendations);
router.get('/history', protect, getHistory);

module.exports = router;
