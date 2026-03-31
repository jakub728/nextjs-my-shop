import { Schema, model, models } from "mongoose";

const adressSchema = new Schema(
  {
    street: { type: String },
    city: { type: String },
    postalCode: { type: String },
    country: { type: String, default: "Polska" },
  },
  { _id: false },
);

const userSchema = new Schema(
  {
    name: { type: String },
    lastName: { type: String },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    password: { type: String, required: true },
    isVerified: { type: Boolean, default: false },
    verificationToken: { type: String },
    expireAt: {
      type: Date,
      default: Date.now,
      index: { expires: "24h" },
    },
    adress: { type: adressSchema },
  },
  { timestamps: true },
);

const User = models.User || model("User", userSchema);

export default User;
