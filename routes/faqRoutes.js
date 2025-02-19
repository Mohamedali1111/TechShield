const express = require('express');
const router = express.Router();
const faqController = require('../Controllers/faqController');

// GET all FAQs
router.get('/', faqController.getAllFAQs);

module.exports = router;
