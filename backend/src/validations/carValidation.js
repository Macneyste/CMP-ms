const { body } = require('express-validator');

const createCarValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('brand').trim().notEmpty().withMessage('Brand is required'),
  body('model').trim().notEmpty().withMessage('Model is required'),
  body('year')
    .isInt({ min: 1900, max: 2026 })
    .withMessage('Year must be between 1900 and 2026'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number')
];

module.exports = {
  createCarValidation
};

