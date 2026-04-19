const { validationResult } = require('express-validator');

const ApiError = require('../utils/apiError');

const validationErrorHandler = (request, _response, next) => {
  const result = validationResult(request);

  if (result.isEmpty()) {
    return next();
  }

  return next(
    new ApiError('Validation failed', 422, {
      fields: result.array()
    })
  );
};

const errorHandler = (error, _request, response, _next) => {
  const statusCode = error.statusCode || 500;

  response.status(statusCode).json({
    success: false,
    message: error.message || 'Something went wrong',
    details: error.details || null,
    stack: process.env.NODE_ENV === 'production' ? undefined : error.stack
  });
};

module.exports = {
  errorHandler,
  validationErrorHandler
};

