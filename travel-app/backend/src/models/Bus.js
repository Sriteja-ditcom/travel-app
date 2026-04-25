import mongoose from 'mongoose';

const busSchema = new mongoose.Schema(
  {
    busNumber: {
      type: String,
      required: true,
      unique: true,
    },
    operatorName: {
      type: String,
      required: true,
    },
    route: {
      from: {
        city: String,
        code: String,
        terminal: String,
      },
      to: {
        city: String,
        code: String,
        terminal: String,
      },
    },
    departureTime: {
      type: Date,
      required: true,
    },
    arrivalTime: {
      type: Date,
      required: true,
    },
    duration: String, // "8h 30m"
    busType: {
      type: String,
      enum: ['AC', 'Non-AC', 'Sleeper', 'Seater'],
      required: true,
    },
    totalSeats: Number,
    availableSeats: Number,
    seats: [
      {
        seatNumber: String,
        type: {
          type: String,
          enum: ['window', 'aisle', 'middle'],
        },
        isAvailable: Boolean,
        price: Number,
      },
    ],
    pricePerSeat: Number,
    amenities: [String], // ['WiFi', 'Charging', 'Reclining Seats']
    operatingDays: [String],
    cancellationPolicy: String,
    ratings: {
      safety: Number,
      comfort: Number,
      cleanliness: Number,
    },
  },
  { timestamps: true }
);

busSchema.index({ 'route.from.code': 1, 'route.to.code': 1, departureTime: 1 });
busSchema.index({ operatorName: 1 });

export default mongoose.model('Bus', busSchema);
