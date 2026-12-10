const express = require("express");
const {
  createPaymentOrder,
  verifyPayment,
  getOrderStatus,
} = require("../controllers/paymentController");
const authMiddleware = require("../middelware/authMiddleware");

const router = express.Router();

router.post("/create-order", authMiddleware(), createPaymentOrder);
router.get("/verify/:orderId", authMiddleware(), verifyPayment);
router.get("/status/:orderId", authMiddleware(), getOrderStatus);

module.exports = router;