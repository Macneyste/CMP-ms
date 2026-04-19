const express = require('express');
const rateLimit = require('express-rate-limit');

const authController = require('../controllers/authController');
const { protect } = require('../middlewares/auth');
const { validationErrorHandler } = require('../middlewares/errorHandler');
const {
  loginValidation,
  registerValidation
} = require('../validations/authValidation');

const router = express.Router();
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts. Please try again later.'
  }
});

router.use(authLimiter);

router.post('/register', registerValidation, validationErrorHandler, authController.register);
router.post('/login', loginValidation, validationErrorHandler, authController.login);
router.post('/refresh', authController.refresh);
router.post('/logout', authController.logout);
router.get('/me', protect, authController.me);
router.get('/session', protect, authController.me);

module.exports = router;
