import mongoose, { type Document, type Types } from "mongoose";

export interface IReview extends Document {
  trip: Types.ObjectId;
  author: Types.ObjectId;
  target: Types.ObjectId;
  rating: number;
  comment: string;
}

const reviewSchema = new mongoose.Schema<IReview>(
  {
    trip: { type: mongoose.Schema.Types.ObjectId, ref: "Trip", required: true },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    target: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, default: "" },
  },
  { timestamps: true },
);

reviewSchema.index({ trip: 1, author: 1, target: 1 }, { unique: true });

module.exports = mongoose.model<IReview>("Review", reviewSchema);
