const express = require('express');

const carController = require('../controllers/carController');
const { authorize, protect } = require('../middlewares/auth');
const { validationErrorHandler } = require('../middlewares/errorHandler');
const { createCarValidation } = require('../validations/carValidation');

const router = express.Router();

router.get('/', carController.listCars);
router.get('/:slug', carController.getCarBySlug);
router.post(
  '/',
  protect,
  authorize('seller', 'admin'),
  createCarValidation,
  validationErrorHandler,
  carController.createCar
);

module.exports = router;

