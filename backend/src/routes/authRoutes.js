const express = require('express');

const authController = require('../controllers/authController');
const { protect } = require('../middlewares/auth');
const { validationErrorHandler } = require('../middlewares/errorHandler');
const {
  loginValidation,
  registerValidation
} = require('../validations/authValidation');

const router = express.Router();

router.post('/register', registerValidation, validationErrorHandler, authController.register);
router.post('/login', loginValidation, validationErrorHandler, authController.login);
router.post('/logout', authController.logout);
router.get('/me', protect, authController.me);

module.exports = router;

