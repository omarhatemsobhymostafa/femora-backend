const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const growthController = require('../controllers/growthController');

router.get('/growth', authController.protect, growthController.getAllGrowth);
router.get('/growth/:id', authController.protect, growthController.getGrowthById);

module.exports = router;
