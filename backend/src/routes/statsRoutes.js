const express = require('express');
const { getDashboardStats } = require('../controllers/statsController');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', requireAdmin, getDashboardStats);

module.exports = router;
