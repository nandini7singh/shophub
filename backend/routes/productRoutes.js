const express = require("express");
const router = express.Router();
const { getAllProducts, addProduct } = require("../controllers/productController");

// GET ALL
router.get("/", getAllProducts);

// ADD PRODUCT
router.post("/", addProduct);

module.exports = router;
