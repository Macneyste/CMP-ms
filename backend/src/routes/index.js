const express = require('express');

const authRoutes = require('./authRoutes');
const carRoutes = require('./carRoutes');
const inquiryRoutes = require('./inquiryRoutes');
const userRoutes = require('./userRoutes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/cars', carRoutes);
router.use('/inquiries', inquiryRoutes);
router.use('/users', userRoutes);

module.exports = router;

