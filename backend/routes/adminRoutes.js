// backend/routes/adminRoutes.js
const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const productsCtrl = require("../controllers/adminProductsController");
const ordersCtrl = require("../controllers/adminOrdersController");
const adminAuth = require("../middleware/adminAuth");

// login & optional seed
router.post("/login", adminController.login);
router.post("/seed", adminController.seedAdmin); // protect or remove on production

// product management (admin only)
router.get("/products", adminAuth, productsCtrl.getProducts);
router.post("/products", adminAuth, productsCtrl.createProduct);
router.put("/products/:id", adminAuth, productsCtrl.updateProduct);
router.delete("/products/:id", adminAuth, productsCtrl.deleteProduct);

// orders management (admin only)
router.get("/orders", adminAuth, ordersCtrl.getOrders);
router.put("/orders/:id/status", adminAuth, ordersCtrl.updateOrderStatus);

module.exports = router;
