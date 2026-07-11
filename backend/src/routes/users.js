const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, getFavorites, toggleFavorite, checkFavorite } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.get('/favorites', getFavorites);
router.post('/favorites/:perfumeId', toggleFavorite);
router.get('/favorites/:perfumeId/check', checkFavorite);

module.exports = router;
