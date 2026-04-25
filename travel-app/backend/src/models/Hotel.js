import mongoose from 'mongoose';

const hotelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Hotel name is required'],
      trim: true,
    },
    description: String,
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
    location: {
      street: String,
      city: {
        type: String,
        required: true,
      },
      state: String,
      country: String,
      zipCode: String,
      latitude: Number,
      longitude: Number,
    },
    amenities: [String], // ['WiFi', 'Pool', 'Gym', 'Parking', 'Restaurant']
    images: [String], // Array of image URLs
    pricePerNight: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: 'INR',
    },
    rooms: [
      {
        roomType: {
          type: String,
          enum: ['Single', 'Double', 'Suite', 'Deluxe'],
        },
        capacity: Number,
        price: Number,
        available: Number,
        images: [String],
        amenities: [String],
      },
    ],
    cancellationPolicy: String,
    checkInTime: String,
    checkOutTime: String,
    policies: {
      petFriendly: Boolean,
      smokingAllowed: Boolean,
      nightAuditAvailable: Boolean,
    },
    contact: {
      phone: String,
      email: String,
      website: String,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    reviews: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Review',
      },
    ],
  },
  { timestamps: true }
);

hotelSchema.index({ 'location.city': 1, pricePerNight: 1 });
hotelSchema.index({ rating: -1 });
hotelSchema.index({ featured: 1 });

export default mongoose.model('Hotel', hotelSchema);
