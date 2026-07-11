const express = require('express');
const router = express.Router();
const {
  getStats, createPerfume, updatePerfume, deletePerfume, getUsers, toggleUserStatus,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('admin'));

router.get('/stats', getStats);
router.post('/perfumes', createPerfume);
router.put('/perfumes/:id', updatePerfume);
router.delete('/perfumes/:id', deletePerfume);
router.get('/users', getUsers);
router.patch('/users/:id/toggle', toggleUserStatus);

module.exports = router;
