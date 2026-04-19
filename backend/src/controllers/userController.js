const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

const getSellerDirectory = asyncHandler(async (_request, response) => {
  const sellers = await User.find({
    role: 'seller'
  })
    .select('name sellerInfo verification avatar location stats')
    .sort({ 'sellerInfo.rating': -1, createdAt: -1 });

  response.status(200).json({
    success: true,
    count: sellers.length,
    data: sellers
  });
});

module.exports = {
  getSellerDirectory
};

