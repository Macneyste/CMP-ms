const mongoose = require('mongoose');
const slugify = require('slugify');

const imageSchema = new mongoose.Schema(
  {
    url: String,
    publicId: String,
    alt: String,
    order: Number,
    isMain: Boolean
  },
  { _id: false }
);

const documentSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['carfax', 'autocheck', 'title', 'inspection']
    },
    url: String,
    publicId: String
  },
  { _id: false }
);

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

const carSchema = new mongoose.Schema(
  {
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    title: {
      type: String,
      trim: true,
      required: true
    },
    slug: {
      type: String,
      unique: true
    },
    vin: {
      type: String,
      unique: true,
      sparse: true,
      uppercase: true
    },
    stockNumber: String,
    brand: {
      type: String,
      required: true
    },
    model: {
      type: String,
      required: true
    },
    year: {
      type: Number,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    originalPrice: Number,
    discount: Number,
    mileage: {
      type: Number,
      default: 0
    },
    fuelType: String,
    transmission: String,
    driveType: String,
    bodyType: String,
    condition: {
      type: String,
      default: 'used'
    },
    color: {
      exterior: String,
      interior: String
    },
    engine: {
      size: String,
      cylinders: Number,
      horsepower: Number,
      torque: Number,
      fuelEconomy: {
        city: Number,
        highway: Number,
        combined: Number
      }
    },
    dimensions: {
      length: Number,
      width: Number,
      height: Number,
      seatingCapacity: Number,
      doors: Number,
      trunkCapacity: Number
    },
    features: [String],
    safety: [String],
    entertainment: [String],
    images: [imageSchema],
    video: {
      walkaround: String,
      interior: String,
      driving: String
    },
    documents: [documentSchema],
    location: {
      address: String,
      city: String,
      state: String,
      zipCode: String,
      coordinates: {
        type: coordinatesSchema,
        default: () => ({})
      }
    },
    status: {
      type: String,
      enum: ['available', 'pending', 'sold', 'reserved', 'removed'],
      default: 'available'
    },
    isFeatured: {
      type: Boolean,
      default: false
    },
    isCertified: {
      type: Boolean,
      default: false
    },
    isApproved: {
      type: Boolean,
      default: false
    },
    approvalNotes: String,
    views: {
      type: Number,
      default: 0
    },
    inquiryCount: {
      type: Number,
      default: 0
    },
    favoriteCount: {
      type: Number,
      default: 0
    },
    seo: {
      metaTitle: String,
      metaDescription: String,
      keywords: [String]
    },
    schedule: {
      availableFrom: Date,
      availableTo: Date,
      showroomHours: {
        type: Map,
        of: String
      }
    }
  },
  {
    timestamps: true
  }
);

carSchema.index({ seller: 1, status: 1 });
carSchema.index({ brand: 1, model: 1, year: -1 });
carSchema.index({ price: 1, mileage: 1 });
carSchema.index({ title: 'text', brand: 'text', model: 'text', features: 'text' });
carSchema.index({ 'location.coordinates': '2dsphere' });

carSchema.pre('validate', function setSlug(next) {
  if (!this.slug && this.title) {
    this.slug = slugify(`${this.title}-${this.year || ''}`, {
      lower: true,
      strict: true
    });
  }

  next();
});

module.exports = mongoose.model('Car', carSchema);

