import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    bookingReference: {
      type: String,
      unique: true,
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    bookingType: {
      type: String,
      enum: ['hotel', 'flight', 'bus'],
      required: true,
    },
    hotelBooking: {
      hotel: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Hotel',
      },
      room: String,
      checkInDate: Date,
      checkOutDate: Date,
      guests: Number,
      rooms: Number,
      pricePerNight: Number,
      totalNights: Number,
    },
    flightBooking: {
      flight: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Flight',
      },
      passengers: [
        {
          name: String,
          email: String,
          phone: String,
          dateOfBirth: Date,
          seatNumber: String,
          seatClass: String,
        },
      ],
      departureDate: Date,
    },
    busBooking: {
      bus: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Bus',
      },
      passengers: [
        {
          name: String,
          email: String,
          phone: String,
          age: Number,
          seatNumber: String,
        },
      ],
      departureDate: Date,
    },
    pricing: {
      basePrice: Number,
      taxes: Number,
      discount: Number,
      totalPrice: Number,
      currency: {
        type: String,
        default: 'INR',
      },
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      default: 'pending',
    },
    paymentStatus: {
      type: String,
      enum: ['unpaid', 'paid', 'refunded'],
      default: 'unpaid',
    },
    paymentMethod: {
      type: String,
      default: 'simulation', // 'credit_card', 'debit_card', etc
    },
    cancellationReason: String,
    cancelledAt: Date,
    trip: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Trip',
    },
  },
  { timestamps: true }
);

bookingSchema.index({ user: 1, status: 1 });
bookingSchema.index({ bookingReference: 1 });
bookingSchema.index({ createdAt: -1 });

export default mongoose.model('Booking', bookingSchema);
