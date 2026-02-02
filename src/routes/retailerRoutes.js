const express = require('express');
const router = express.Router();

const { authenticate } = require('../middleware/authMiddleware');
const retailerController = require('../controllers/retailerController');

router.post('/', authenticate, retailerController.createRetailer);

module.exports = router;
