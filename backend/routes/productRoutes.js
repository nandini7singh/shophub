const express = require("express");
const router = express.Router();
const { getProducts, addProduct } = require("../controllers/productController");

// GET ALL
router.get("/", getProducts);

// ADD PRODUCT
router.post("/", addProduct);

module.exports = router;
