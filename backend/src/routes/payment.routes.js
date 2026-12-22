
const express = require("express");
const router = express.Router();

const paymentService = require("../services/payment.service");

// GET /api/payments/plans
router.get("/plans", (req, res) => {
  res.json({
    success: true,
    plans: paymentService.getSubscriptionPlans()
  });
});

// GET /api/payments/methods
router.get("/methods", (req, res) => {
  res.json({
    success: true,
    methods: paymentService.getPaymentMethods()
  });
});

// POST /api/payments/create
router.post("/create", async (req, res) => {
  try {
    const payment = await paymentService.createPayment(
      req.body || {}
    );

    res.status(201).json({
      success: true,
      payment
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message
    });
  }
});

// POST /api/payments/verify
router.post("/verify", async (req, res) => {
  try {
    const result = await paymentService.verifyPayment(
      req.body?.transactionId
    );

    res.json({
      success: true,
      result
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
