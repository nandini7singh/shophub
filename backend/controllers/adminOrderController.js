// backend/controllers/adminOrdersController.js
const Order = require("../models/orderModel");

// GET all orders
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "-password").sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE order status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body; // expected e.g. 'pending','shipped','delivered','cancelled'
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    order.paymentStatus = status;
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
