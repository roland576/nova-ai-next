
const express = require("express");
const router = express.Router();

const usageService = require("../services/usage.service");

// GET /api/usage/:userId
router.get("/:userId", (req, res) => {
  try {
    const records = usageService.getUserUsage(req.params.userId);

    res.json({
      success: true,
      totalCreditsUsed:
        usageService.getTotalCreditsUsed(req.params.userId),
      records
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// POST /api/usage/:userId
router.post("/:userId", (req, res) => {
  try {
    const record = usageService.recordUsage(
      req.params.userId,
      req.body
    );

    res.status(201).json({
      success: true,
      record
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
