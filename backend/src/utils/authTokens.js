const crypto = require('crypto');
const jwt = require('jsonwebtoken');

const env = require('../config/env');

const cookieOptions = (maxAge) => ({
  httpOnly: true,
  sameSite: 'lax',
  secure: env.nodeEnv === 'production',
  signed: false,
  maxAge
});

const signAccessToken = (userId) =>
  jwt.sign({ sub: userId }, env.jwtSecret, { expiresIn: env.jwtExpire });

const signRefreshToken = (userId) =>
  jwt.sign({ sub: userId }, env.jwtRefreshSecret, {
    expiresIn: env.jwtRefreshExpire
  });

const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');

const setAuthCookies = (response, accessToken, refreshToken) => {
  response.cookie('accessToken', accessToken, cookieOptions(7 * 24 * 60 * 60 * 1000));
  response.cookie('refreshToken', refreshToken, cookieOptions(30 * 24 * 60 * 60 * 1000));
};

const clearAuthCookies = (response) => {
  response.clearCookie('accessToken');
  response.clearCookie('refreshToken');
};

const buildAuthUser = (user) => ({
  id: user._id,
  name: user.name,
  fullName: user.fullName,
  email: user.email,
  role: user.role,
  avatar: user.avatar,
  phone: user.phone,
  bio: user.bio,
  verification: user.verification,
  sellerInfo: user.sellerInfo,
  stats: user.stats,
  preferences: user.preferences,
  profileCompleteness: user.profileCompleteness(),
  createdAt: user.createdAt,
  updatedAt: user.updatedAt
});

module.exports = {
  signAccessToken,
  signRefreshToken,
  hashToken,
  setAuthCookies,
  clearAuthCookies,
  buildAuthUser
};
