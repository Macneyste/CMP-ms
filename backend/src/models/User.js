const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');

const coordinatesSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      default: [0, 0]
    }
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: {
      first: {
        type: String,
        trim: true,
        required: true
      },
      last: {
        type: String,
        trim: true,
        required: true
      }
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      unique: true,
      required: true
    },
    phone: {
      number: String,
      verified: {
        type: Boolean,
        default: false
      }
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false
    },
    role: {
      type: String,
      enum: ['buyer', 'seller', 'admin'],
      default: 'buyer'
    },
    avatar: {
      url: String,
      publicId: String
    },
    coverPhoto: String,
    bio: String,
    location: {
      address: String,
      city: String,
      state: String,
      zipCode: String,
      country: {
        type: String,
        default: 'United States'
      },
      coordinates: {
        type: coordinatesSchema,
        default: () => ({})
      }
    },
    verification: {
      email: {
        type: Boolean,
        default: false
      },
      phone: {
        type: Boolean,
        default: false
      },
      identity: {
        type: Boolean,
        default: false
      },
      business: {
        type: Boolean,
        default: false
      },
      status: {
        type: String,
        enum: ['pending', 'verified', 'rejected'],
        default: 'pending'
      }
    },
    sellerInfo: {
      dealerName: String,
      licenseNumber: String,
      yearsInBusiness: Number,
      totalSales: {
        type: Number,
        default: 0
      },
      rating: {
        type: Number,
        default: 0
      },
      reviewCount: {
        type: Number,
        default: 0
      }
    },
    preferences: {
      notifications: {
        email: {
          type: Boolean,
          default: true
        },
        sms: {
          type: Boolean,
          default: false
        },
        push: {
          type: Boolean,
          default: true
        }
      },
      language: {
        type: String,
        default: 'en'
      },
      currency: {
        type: String,
        default: 'USD'
      },
      distanceUnit: {
        type: String,
        enum: ['miles', 'km'],
        default: 'miles'
      }
    },
    stats: {
      listingsCount: {
        type: Number,
        default: 0
      },
      soldCount: {
        type: Number,
        default: 0
      },
      totalViews: {
        type: Number,
        default: 0
      },
      responseRate: {
        type: Number,
        default: 0
      },
      responseTime: {
        type: Number,
        default: 0
      }
    },
    security: {
      twoFactorEnabled: {
        type: Boolean,
        default: false
      },
      twoFactorSecret: String,
      refreshTokenHash: String,
      passwordChangedAt: Date,
      lastLogin: Date,
      loginAttempts: {
        type: Number,
        default: 0
      },
      lockedUntil: Date
    }
  },
  {
    timestamps: true
  }
);

userSchema.index({ role: 1 });
userSchema.index({ 'location.coordinates': '2dsphere' });

userSchema.virtual('fullName').get(function fullName() {
  return `${this.name.first} ${this.name.last}`;
});

userSchema.methods.comparePassword = function comparePassword(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.profileCompleteness = function profileCompleteness() {
  const checklist = [
    Boolean(this.avatar?.url),
    Boolean(this.bio),
    Boolean(this.phone?.number),
    Boolean(this.location?.city),
    Boolean(this.verification?.email)
  ];

  return Math.round((checklist.filter(Boolean).length / checklist.length) * 100);
};

userSchema.methods.hasPasswordChangedAfter = function hasPasswordChangedAfter(iat) {
  if (!this.security?.passwordChangedAt || !iat) {
    return false;
  }

  return this.security.passwordChangedAt.getTime() > iat * 1000;
};

userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) {
    return next();
  }

  this.password = await bcrypt.hash(this.password, 12);
  this.security.passwordChangedAt = new Date();
  return next();
});

module.exports = mongoose.model('User', userSchema);
