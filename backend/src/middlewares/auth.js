const jwt = require('jsonwebtoken');

const env = require('../config/env');
const User = require('../models/User');
const ApiError = require('../utils/apiError');
const asyncHandler = require('../utils/asyncHandler');

const protect = asyncHandler(async (request, _response, next) => {
  const bearerToken = request.headers.authorization?.startsWith('Bearer ')
    ? request.headers.authorization.split(' ')[1]
    : null;
  const token = request.cookies.accessToken || bearerToken;

  if (!token) {
    throw new ApiError('Authentication required', 401);
  }

  const payload = jwt.verify(token, env.jwtSecret);
  const user = await User.findById(payload.sub).select('-password');

  if (!user) {
    throw new ApiError('User not found', 401);
  }

  request.user = user;
  next();
});

const authorize =
  (...roles) =>
  (request, _response, next) => {
    if (!roles.includes(request.user.role)) {
      return next(new ApiError('Access denied', 403));
    }

    return next();
  };

module.exports = {
  protect,
  authorize
};

