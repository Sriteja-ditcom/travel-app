import mongoose from 'mongoose';

const flightSchema = new mongoose.Schema(
  {
    flightNumber: {
      type: String,
      required: true,
      unique: true,
    },
    airline: {
      type: String,
      required: true,
    },
    aircraft: String,
    departure: {
      airport: String,
      code: String,
      city: String,
      time: {
        type: Date,
        required: true,
      },
    },
    arrival: {
      airport: String,
      code: String,
      city: String,
      time: {
        type: Date,
        required: true,
      },
    },
    duration: String, // "2h 30m"
    stops: {
      type: Number,
      default: 0,
    },
    stopDetails: [String], // [{"airport": "code", "duration": "30m"}]
    seats: {
      economy: {
        available: Number,
        price: Number,
        baggage: String,
      },
      premium: {
        available: Number,
        price: Number,
        baggage: String,
      },
      business: {
        available: Number,
        price: Number,
        baggage: String,
      },
    },
    operatingDays: [String], // ['MON', 'TUE', 'WED', etc]
    basePrice: Number,
    currency: {
      type: String,
      default: 'INR',
    },
    amenities: [String], // ['In-flight Meal', 'WiFi', 'USB Charging']
  },
  { timestamps: true }
);

flightSchema.index({ 'departure.code': 1, 'arrival.code': 1, 'departure.time': 1 });
flightSchema.index({ airline: 1 });

export default mongoose.model('Flight', flightSchema);
