const Inquiry = require('../models/Inquiry');
const asyncHandler = require('../utils/asyncHandler');

const createInquiry = asyncHandler(async (request, response) => {
  const inquiry = await Inquiry.create({
    ...request.body,
    buyer: request.user?._id,
    metadata: {
      ipAddress: request.ip,
      userAgent: request.headers['user-agent'],
      referrer: request.headers.referer
    }
  });

  response.status(201).json({
    success: true,
    data: inquiry
  });
});

const listMyInquiries = asyncHandler(async (request, response) => {
  const inquiries = await Inquiry.find({
    $or: [{ buyer: request.user._id }, { seller: request.user._id }]
  })
    .populate('car', 'title price images slug')
    .sort({ createdAt: -1 });

  response.status(200).json({
    success: true,
    count: inquiries.length,
    data: inquiries
  });
});

module.exports = {
  createInquiry,
  listMyInquiries
};

