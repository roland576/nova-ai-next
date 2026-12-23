
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const usageService = require("../services/usage.service");

// All usage endpoints require verified Supabase authentication.
router.use(authMiddleware);

// GET /api/usage
// Retrieve only the authenticated user's usage.
router.get("/", async (req, res, next) => {
  try {
    const userId = req.user.id;

    const [records, totalCreditsUsed] = await Promise.all([
      usageService.getUserUsage(userId),
      usageService.getTotalCreditsUsed(userId)
    ]);

    return res.status(200).json({
      success: true,
      totalCreditsUsed,
      records
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
