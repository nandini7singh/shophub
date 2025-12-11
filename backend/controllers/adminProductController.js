// backend/controllers/adminProductsController.js
const Product = require("../models/Product");

// GET all products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE product
exports.createProduct = async (req, res) => {
  try {
    const { name, category, image, price, rating, description } = req.body;
    const p = new Product({ name, category, image, price, rating: rating || 5, description });
    await p.save();
    res.status(201).json(p);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE product
exports.updateProduct = async (req, res) => {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ message: "Product not found" });
    const { name, category, image, price, rating, description } = req.body;
    p.name = name ?? p.name;
    p.category = category ?? p.category;
    p.image = image ?? p.image;
    p.price = price ?? p.price;
    p.rating = rating ?? p.rating;
    p.description = description ?? p.description;
    await p.save();
    res.json(p);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE product
exports.deleteProduct = async (req, res) => {
  try {
    const p = await Product.findByIdAndDelete(req.params.id);
    if (!p) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
