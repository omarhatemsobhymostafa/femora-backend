const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const growthController = require('../controllers/growthController');

router.get('/growth', growthController.getAllGrowth);
router.get('/growth/:id', growthController.getGrowthById);
router.patch(
    '/growth/:id',
    authController.protect,
    authController.restricTo('admin'),
    growthController.updateGrowthById
);

module.exports = router;
