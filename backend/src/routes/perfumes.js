const express = require('express');
const router = express.Router();
const {
  getPerfumes, getPerfume, getTrending, getFeatured,
  getAllNotes, getBrands, comparePerfumes, addReview, getIndianCollections,
} = require('../controllers/perfumeController');
const { protect, optionalAuth } = require('../middleware/auth');

router.get('/', getPerfumes);
router.get('/trending', getTrending);
router.get('/featured', getFeatured);
router.get('/notes', getAllNotes);
router.get('/brands', getBrands);
router.get('/compare', comparePerfumes);
router.get('/indian-collections', getIndianCollections);
router.get('/:id', optionalAuth, getPerfume);
router.post('/:id/reviews', protect, addReview);

module.exports = router;
