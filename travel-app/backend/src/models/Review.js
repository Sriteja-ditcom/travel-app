import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    target: {
      type: String,
      enum: ['hotel', 'destination', 'flight', 'bus'],
      required: true,
    },
    targetId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    title: String,
    content: {
      type: String,
      required: true,
    },
    images: [String],
    verified: {
      type: Boolean,
      default: false,
    }, // User has actually been there
    helpful: {
      type: Number,
      default: 0,
    },
    unhelpful: {
      type: Number,
      default: 0,
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    replies: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        content: String,
        createdAt: Date,
      },
    ],
  },
  { timestamps: true }
);

reviewSchema.index({ targetId: 1, target: 1 });
reviewSchema.index({ user: 1 });
reviewSchema.index({ rating: -1, helpful: -1 });

export default mongoose.model('Review', reviewSchema);
