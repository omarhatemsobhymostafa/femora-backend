const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const myChildController = require('../controllers/myChildController');

router.post('/my-child', authController.protect, myChildController.createChild);
router.post('/get-my-child', authController.protect, myChildController.getChild);

module.exports = router;
