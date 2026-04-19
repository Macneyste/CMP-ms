const express = require('express');

const inquiryController = require('../controllers/inquiryController');
const { protect } = require('../middlewares/auth');

const router = express.Router();

router.post('/', inquiryController.createInquiry);
router.get('/me', protect, inquiryController.listMyInquiries);

module.exports = router;

