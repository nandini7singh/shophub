const Order = require("../models/orderModel");

// Create new order
const createOrder = async (req, res) => {
  try {
    const { products, amount } = req.body;

    // req.user is coming from auth middleware
    const newOrder = await Order.create({
      user: req.user._id,
      products,
      amount,
      paymentStatus: "pending"
    });

    res.status(201).json({
      success: true,
      message: "Order created",
      order: newOrder
    });

  } catch (error) {
    res.status(500).json({ success: false, message: "Order creation failed" });
  }
};

// Get orders of logged in user
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: "Fetching orders failed" });
  }
};

module.exports = { createOrder, getOrders };
