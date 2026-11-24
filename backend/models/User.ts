import mongoose, { type Document } from "mongoose";
import bcrypt from "bcryptjs";

export interface IVehicle {
  brand?: string;
  model?: string;
  color?: string;
  plateNumber?: string;
}

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
  phone?: string;
  profilePhoto: string;
  vehicle: IVehicle;
  averageRating: number;
  reviewCount: number;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema = new mongoose.Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true, minlength: 6 },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    phone: { type: String },
    profilePhoto: { type: String, default: "" },
    vehicle: {
      brand: { type: String },
      model: { type: String },
      color: { type: String },
      plateNumber: { type: String },
    },
    averageRating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
  },
  { timestamps: true },
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = function (candidatePassword: string) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model<IUser>("User", userSchema);
