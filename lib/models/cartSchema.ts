import { Schema, model, models } from "mongoose";

const cartItemSchema = new Schema({
  productId: { type: Schema.Types.ObjectId, ref: "Product" },
  quantity: { type: Number, default: 1 },
  size: { type: String },
});

const cartSchema = new Schema(
  {
    items: [cartItemSchema],
    totalPrice: { type: Number, default: 0 },
    user: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

const Cart = models.Cart || model("Cart", cartSchema);

export default Cart;
