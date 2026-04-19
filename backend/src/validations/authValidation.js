const { body } = require('express-validator');

const passwordRules = body('password')
  .isLength({ min: 8 })
  .withMessage('Password must be at least 8 characters long')
  .matches(/[A-Z]/)
  .withMessage('Password must include an uppercase letter')
  .matches(/[a-z]/)
  .withMessage('Password must include a lowercase letter')
  .matches(/[0-9]/)
  .withMessage('Password must include a number')
  .matches(/[^A-Za-z0-9]/)
  .withMessage('Password must include a special character');

const registerValidation = [
  body('firstName')
    .trim()
    .isLength({ min: 2, max: 40 })
    .withMessage('First name must be between 2 and 40 characters'),
  body('lastName')
    .trim()
    .isLength({ min: 2, max: 40 })
    .withMessage('Last name must be between 2 and 40 characters'),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('role').optional().isIn(['buyer', 'seller']),
  passwordRules,
  body('passwordConfirmation')
    .custom((value, { req }) => value === req.body.password)
    .withMessage('Password confirmation must match password')
];

const loginValidation = [
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required')
];

module.exports = {
  registerValidation,
  loginValidation
};
