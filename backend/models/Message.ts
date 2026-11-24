import mongoose, { type Document, type Types } from "mongoose";

export interface IMessage extends Document {
  trip: Types.ObjectId;
  sender: Types.ObjectId;
  recipient: Types.ObjectId;
  content: string;
  read: boolean;
}

const messageSchema = new mongoose.Schema<IMessage>(
  {
    trip: { type: mongoose.Schema.Types.ObjectId, ref: "Trip", required: true },
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    content: { type: String, required: true },
    read: { type: Boolean, default: false },
  },
  { timestamps: true },
);

module.exports = mongoose.model<IMessage>("Message", messageSchema);
