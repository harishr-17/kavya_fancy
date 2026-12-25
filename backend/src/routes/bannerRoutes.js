const express = require('express');
const {
  getBanners,
  createBanner,
  updateBanner,
  deleteBanner,
} = require('../controllers/bannerController');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getBanners);

// Protected Admin Routes
router.post('/', requireAdmin, createBanner);
router.put('/:id', requireAdmin, updateBanner);
router.delete('/:id', requireAdmin, deleteBanner);

module.exports = router;
