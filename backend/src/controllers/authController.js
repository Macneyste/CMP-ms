const User = require('../models/User');
const ApiError = require('../utils/apiError');
const asyncHandler = require('../utils/asyncHandler');
const env = require('../config/env');
const {
  buildAuthUser,
  clearAuthCookies,
  hashToken,
  setAuthCookies,
  signAccessToken,
  signRefreshToken
} = require('../utils/authTokens');

const buildSessionResponse = async (user, response, statusCode = 200) => {
  const accessToken = signAccessToken(user._id);
  const refreshToken = signRefreshToken(user._id);

  user.security.refreshTokenHash = hashToken(refreshToken);
  user.security.lastLogin = new Date();
  user.security.loginAttempts = 0;
  user.security.lockedUntil = undefined;
  await user.save({ validateBeforeSave: false });

  setAuthCookies(response, accessToken, refreshToken);

  response.status(statusCode).json({
    success: true,
    data: {
      user: buildAuthUser(user),
      tokens: {
        expiresIn: env.jwtExpire,
        refreshExpiresIn: env.jwtRefreshExpire
      }
    }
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

  await buildSessionResponse(user, response, 201);
});

const login = asyncHandler(async (request, response) => {
  const user = await User.findOne({ email: request.body.email }).select('+password');

  if (!user) {
    throw new ApiError('Invalid credentials', 401);
  }

  if (user.security.lockedUntil && user.security.lockedUntil > new Date()) {
    throw new ApiError('Account temporarily locked. Try again later.', 423);
  }

  const isPasswordValid = await user.comparePassword(request.body.password);

  if (!isPasswordValid) {
    user.security.loginAttempts += 1;

    if (user.security.loginAttempts >= 5) {
      user.security.lockedUntil = new Date(Date.now() + 15 * 60 * 1000);
    }

    await user.save({ validateBeforeSave: false });
    throw new ApiError('Invalid credentials', 401);
  }

  await buildSessionResponse(user, response, 200);
});

const refresh = asyncHandler(async (request, response) => {
  const refreshToken = request.cookies.refreshToken;

  if (!refreshToken) {
    throw new ApiError('Refresh token missing', 401);
  }

  let payload;

  try {
    payload = require('jsonwebtoken').verify(refreshToken, env.jwtRefreshSecret);
  } catch (_error) {
    throw new ApiError('Invalid or expired refresh token', 401);
  }

  const user = await User.findById(payload.sub).select('+password');

  if (!user || !user.security.refreshTokenHash) {
    throw new ApiError('Session not found', 401);
  }

  if (user.security.refreshTokenHash !== hashToken(refreshToken)) {
    throw new ApiError('Refresh token mismatch', 401);
  }

  await buildSessionResponse(user, response, 200);
});

const logout = asyncHandler(async (_request, response) => {
  const refreshToken = _request.cookies.refreshToken;

  if (refreshToken) {
    try {
      const payload = require('jsonwebtoken').verify(refreshToken, env.jwtRefreshSecret);
      const user = await User.findById(payload.sub);

      if (user) {
        user.security.refreshTokenHash = undefined;
        await user.save({ validateBeforeSave: false });
      }
    } catch (_error) {
      // Cookie cleanup is enough if the token is already invalid.
    }
  }

  clearAuthCookies(response);

  response.status(200).json({
    success: true,
    message: 'Logged out successfully'
  });
});

const me = asyncHandler(async (request, response) => {
  response.status(200).json({
    success: true,
    data: buildAuthUser(request.user)
  });
});

module.exports = {
  register,
  login,
  refresh,
  logout,
  me
};
