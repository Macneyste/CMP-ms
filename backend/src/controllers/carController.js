const Car = require('../models/Car');
const asyncHandler = require('../utils/asyncHandler');

const listCars = asyncHandler(async (request, response) => {
  const filters = {};

  if (request.query.brand) {
    filters.brand = request.query.brand;
  }

  if (request.query.status) {
    filters.status = request.query.status;
  }

  if (request.query.minPrice || request.query.maxPrice) {
    filters.price = {};

    if (request.query.minPrice) {
      filters.price.$gte = Number(request.query.minPrice);
    }

    if (request.query.maxPrice) {
      filters.price.$lte = Number(request.query.maxPrice);
    }
  }

  const cars = await Car.find(filters)
    .populate('seller', 'name sellerInfo verification')
    .sort({ isFeatured: -1, createdAt: -1 })
    .limit(Number(request.query.limit) || 24);

  response.status(200).json({
    success: true,
    count: cars.length,
    data: cars
  });
});

const getCarBySlug = asyncHandler(async (request, response) => {
  const car = await Car.findOne({ slug: request.params.slug }).populate(
    'seller',
    'name sellerInfo verification stats'
  );

  if (!car) {
    response.status(404).json({
      success: false,
      message: 'Car not found'
    });
    return;
  }

  response.status(200).json({
    success: true,
    data: car
  });
});

const createCar = asyncHandler(async (request, response) => {
  const car = await Car.create({
    ...request.body,
    seller: request.user._id
  });

  response.status(201).json({
    success: true,
    data: car
  });
});

module.exports = {
  listCars,
  getCarBySlug,
  createCar
};

