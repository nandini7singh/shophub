// backend/routes/paymentRoutes.js
const express = require("express");
const router = express.Router();
const razorpay = require("../config/razorpay");

// SIMPLE TEST PAYMENT ORDER (no auth for now)
router.post("/order", async (req, res) => {
  try {
    const { amount } = req.body; // coming from frontend

    console.log("Payment request amount:", amount);

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: "Invalid amount" });
    }

    const options = {
      amount: Math.round(amount * 100), // rupees → paise
      currency: "INR",
      receipt: "receipt_" + Date.now()
    };

    const order = await razorpay.orders.create(options);
    console.log("Razorpay order created:", order.id);

    res.json(order);          // send order to frontend
  } catch (err) {
    console.error("Payment Error:", err);
    res.status(500).json({ message: "Payment order failed" });
  }
});

module.exports = router;
