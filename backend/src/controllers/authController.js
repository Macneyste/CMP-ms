const jwt = require('jsonwebtoken');

const env = require('../config/env');
const User = require('../models/User');
const ApiError = require('../utils/apiError');
const asyncHandler = require('../utils/asyncHandler');

const signAccessToken = (userId) =>
  jwt.sign({ sub: userId }, env.jwtSecret, { expiresIn: env.jwtExpire });

const signRefreshToken = (userId) =>
  jwt.sign({ sub: userId }, env.jwtRefreshSecret, {
    expiresIn: env.jwtRefreshExpire
  });

const setAuthCookies = (response, userId) => {
  response.cookie('accessToken', signAccessToken(userId), {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.nodeEnv === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });

  response.cookie('refreshToken', signRefreshToken(userId), {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.nodeEnv === 'production',
    maxAge: 30 * 24 * 60 * 60 * 1000
  });
};

const register = asyncHandler(async (request, response) => {
  const existingUser = await User.findOne({ email: request.body.email });

  if (existingUser) {
    throw new ApiError('Email already in use', 409);
  }

  const user = await User.create({
    name: {
      first: request.body.firstName,
      last: request.body.lastName
    },
    email: request.body.email,
    password: request.body.password,
    role: request.body.role || 'buyer'
  });

  setAuthCookies(response, user._id);

  response.status(201).json({
    success: true,
    data: {
      id: user._id,
      email: user.email,
      role: user.role
    }
  });
});

const login = asyncHandler(async (request, response) => {
  const user = await User.findOne({ email: request.body.email }).select('+password');

  if (!user) {
    throw new ApiError('Invalid credentials', 401);
  }

  const isPasswordValid = await user.comparePassword(request.body.password);

  if (!isPasswordValid) {
    throw new ApiError('Invalid credentials', 401);
  }

  user.security.lastLogin = new Date();
  await user.save();

  setAuthCookies(response, user._id);

  response.status(200).json({
    success: true,
    data: {
      id: user._id,
      email: user.email,
      role: user.role
    }
  });
});

const logout = asyncHandler(async (_request, response) => {
  response.clearCookie('accessToken');
  response.clearCookie('refreshToken');

  response.status(200).json({
    success: true,
    message: 'Logged out successfully'
  });
});

const me = asyncHandler(async (request, response) => {
  response.status(200).json({
    success: true,
    data: {
      ...request.user.toObject(),
      profileCompleteness: request.user.profileCompleteness()
    }
  });
});

module.exports = {
  register,
  login,
  logout,
  me
};

