const razorpay = require("../config/razorpay");
const crypto = require("crypto");
const Order = require("../models/orderModel");

// CREATE PAYMENT ORDER
exports.createPaymentOrder = async (req, res) => {
  try {
    const { products, amount } = req.body;

    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: "receipt_" + Date.now()
    };

    const order = await razorpay.orders.create(options);

    await Order.create({
      user: req.user._id,
      products,
      amount,
      orderId: order.id
    });

    res.json(order);

  } catch (error) {
    res.status(500).json({ message: "Payment order failed" });
  }
};

// VERIFY PAYMENT SIGNATURE
exports.verifyPayment = async (req, res) => {
  try {
    const { orderId, paymentId, signature } = req.body;

    const body = orderId + "|" + paymentId;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    if (expectedSignature === signature) {
      await Order.findOneAndUpdate(
        { orderId },
        { paymentStatus: "paid", paymentId }
      );
      return res.json({ success: true });
    }

    res.status(400).json({ success: false, message: "Invalid payment" });

  } catch (error) {
    res.status(500).json({ message: "Payment verify failed" });
  }
};
