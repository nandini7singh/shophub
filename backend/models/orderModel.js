const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  products: [
    {
      productId: String,
      name: String,
      price: Number,
      quantity: Number
    }
  ],
  amount: {
    type: Number,
    required: true
  },
  paymentStatus: {
    type: String,
    default: "pending"
  },
  orderId: {
    type: String
  },
  paymentId: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
