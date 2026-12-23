
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const { getDatabase } = require("../config/database");

router.use(authMiddleware);

// Get the authenticated user's credit balance and transaction history.
router.get("/", async (req, res, next) => {
  try {
    const userId = req.user.id;

    const database = getDatabase();

    const [profileResult, transactionsResult] = await Promise.all([
      database
        .from("profiles")
        .select("credits_balance, subscription_plan")
        .eq("id", userId)
        .maybeSingle(),

      database
        .from("credit_transactions")
        .select(
          "id, transaction_type, amount, balance_after, description, created_at"
        )
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(100)
    ]);

    if (profileResult.error) throw profileResult.error;
    if (transactionsResult.error) throw transactionsResult.error;

    if (!profileResult.data) {
      return res.status(404).json({
        success: false,
        message: "User credit profile not found."
      });
    }

    return res.status(200).json({
      success: true,
      creditsBalance: profileResult.data.credits_balance,
      subscriptionPlan: profileResult.data.subscription_plan,
      transactions: transactionsResult.data
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
