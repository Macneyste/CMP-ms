const mongoose = require('mongoose');

const threadMessageSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    message: {
      type: String,
      trim: true
    },
    attachments: [String],
    readAt: Date
  },
  {
    _id: false,
    timestamps: {
      createdAt: true,
      updatedAt: false
    }
  }
);

const inquirySchema = new mongoose.Schema(
  {
    car: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Car',
      required: true
    },
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    type: {
      type: String,
      enum: ['inquiry', 'test_drive', 'offer', 'question'],
      default: 'inquiry'
    },
    name: String,
    email: String,
    phone: String,
    message: {
      type: String,
      required: true
    },
    preferredContact: {
      type: String,
      enum: ['email', 'phone', 'whatsapp'],
      default: 'email'
    },
    proposedPrice: Number,
    preferredDate: Date,
    preferredTime: String,
    status: {
      type: String,
      enum: ['unread', 'read', 'replied', 'archived', 'spam'],
      default: 'unread'
    },
    conversationThread: [threadMessageSchema],
    metadata: {
      ipAddress: String,
      userAgent: String,
      referrer: String
    }
  },
  {
    timestamps: true
  }
);

inquirySchema.index({ seller: 1, status: 1, createdAt: -1 });
inquirySchema.index({ car: 1, buyer: 1 });

module.exports = mongoose.model('Inquiry', inquirySchema);

