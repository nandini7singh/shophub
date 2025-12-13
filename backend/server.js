// backend/server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// connect DB
connectDB();

// normal routes (your existing ones)
app.use("/api/auth", require("./routes/authRoutes"));

const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);

app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/payment", require("./routes/paymentRoutes"));

// admin routes
app.use("/api/admin", require("./routes/adminRoutes"));

// serve frontend (optional if you want server to serve static frontend)
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "..", "frontend")));
  app.get("*", (req, res) => res.sendFile(path.join(__dirname, "..", "frontend", "index.html")));
}

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
