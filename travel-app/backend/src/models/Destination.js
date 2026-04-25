import mongoose from 'mongoose';

const destinationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    description: String,
    images: [String],
    location: {
      latitude: Number,
      longitude: Number,
      address: String,
      city: String,
      state: String,
      country: String,
    },
    bestSeasons: [String], // ['summer', 'winter', 'monsoon']
    budgetEstimate: {
      budget: Number,
      midRange: Number,
      luxury: Number,
      currency: {
        type: String,
        default: 'INR',
      },
    },
    attractions: [
      {
        name: String,
        description: String,
        type: String, // 'adventure', 'cultural', 'religious', 'nature'
        image: String,
      },
    ],
    accommodations: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Hotel',
      },
    ],
    rating: {
      type: Number,
      min: 0,
      max: 5,
    },
    reviewCount: Number,
    popularity: {
      type: Number,
      default: 0,
    },
    trending: {
      type: Boolean,
      default: false,
    },
    activities: [String], // ['trekking', 'water sports', 'cultural tours']
    tags: [String],
  },
  { timestamps: true }
);

destinationSchema.index({ trending: 1, popularity: -1 });
destinationSchema.index({ 'location.city': 1 });

export default mongoose.model('Destination', destinationSchema);
