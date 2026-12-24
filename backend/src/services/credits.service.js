
const { getDatabase } = require("../config/database");

// NOVA AI subscription plans
const CREDIT_PLANS = Object.freeze({
  free: Object.freeze({
    name: "Free",
    monthlyCredits: 50
  }),
  pro: Object.freeze({
    name: "Pro",
    monthlyCredits: 2500
  }),
  builder: Object.freeze({
    name: "Builder",
    monthlyCredits: 7500
  }),
  enterprise: Object.freeze({
    name: "Enterprise",
    monthlyCredits: 30000
  })
});

// Get plan information
const getPlan = (planName) => {
  if (typeof planName !== "string") return null;
  return CREDIT_PLANS[planName.trim().toLowerCase()] || null;
};

// Get monthly credit allowance
const getCreditAllowance = (planName) => {
  const plan = getPlan(planName);
  return plan ? plan.monthlyCredits : 0;
};

// Validate positive safe integer credit amounts
const validatePositiveAmount = (amount) => {
  return Number.isSafeInteger(amount) && amount > 0;
};

// Check whether a user has enough credits
const hasEnoughCredits = (balance, cost) => {
  return (
    Number.isSafeInteger(balance) &&
    Number.isSafeInteger(cost) &&
    balance >= 0 &&
    cost > 0 &&
    balance >= cost
  );
};

// Calculate remaining credits
const calculateRemainingCredits = (balance, cost) => {
  if (!hasEnoughCredits(balance, cost)) return null;
  return balance - cost;
};

// Execute a permanent database credit transaction
const applyCreditTransaction = async ({
  userId,
  transactionType,
  amount,
  description = null,
  referenceId
}) => {
  if (!userId) {
    throw new Error("A user ID is required.");
  }

  const allowedTypes = [
    "purchase",
    "usage",
    "refund",
    "adjustment",
    "monthly_allocation"
  ];

  if (!allowedTypes.includes(transactionType)) {
    throw new Error("Invalid credit transaction type.");
  }

  if (
    !Number.isSafeInteger(amount) ||
    amount === 0
  ) {
    throw new Error("A valid non-zero integer amount is required.");
  }

  if (
    transactionType !== "adjustment" &&
    amount < 0
  ) {
    throw new Error("This transaction requires a positive amount.");
  }

  if (
    typeof referenceId !== "string" ||
    !referenceId.trim()
  ) {
    throw new Error("A unique transaction reference is required.");
  }

  if (
    description !== null &&
    typeof description !== "string"
  ) {
    throw new Error("Transaction description must be text.");
  }

  const { data, error } = await getDatabase().rpc(
    "apply_credit_transaction",
    {
      p_user_id: userId,
      p_transaction_type: transactionType,
      p_amount: amount,
      p_description: description,
      p_reference_id: referenceId.trim()
    }
  );

  if (error) {
    throw new Error(
      `Credit transaction failed: ${error.message}`
    );
  }

  if (!data || !data.transaction_id) {
    throw new Error("The credit transaction returned an invalid response.");
  }

  return data;
};

// Deduct credits for NOVA usage
const deductCredits = async ({
  userId,
  amount,
  description,
  referenceId
}) => {
  if (!validatePositiveAmount(amount)) {
    throw new Error("Usage cost must be a positive safe integer.");
  }

  return applyCreditTransaction({
    userId,
    transactionType: "usage",
    amount,
    description,
    referenceId
  });
};

// Add purchased, refunded or allocated credits
const addCredits = async ({
  userId,
  amount,
  transactionType,
  description,
  referenceId
}) => {
  if (
    !["purchase", "refund", "monthly_allocation"].includes(
      transactionType
    )
  ) {
    throw new Error("Unsupported credit addition type.");
  }

  if (!validatePositiveAmount(amount)) {
    throw new Error("Credit addition must be a positive safe integer.");
  }

  return applyCreditTransaction({
    userId,
    transactionType,
    amount,
    description,
    referenceId
  });
};

// Administrative credit adjustment
const adjustCredits = async ({
  userId,
  amount,
  description,
  referenceId
}) => {
  if (
    !Number.isSafeInteger(amount) ||
    amount === 0
  ) {
    throw new Error("Adjustment must be a non-zero safe integer.");
  }

  return applyCreditTransaction({
    userId,
    transactionType: "adjustment",
    amount,
    description,
    referenceId
  });
};

// Return all available plans
const getAllPlans = () => CREDIT_PLANS;

module.exports = {
  getPlan,
  getCreditAllowance,
  hasEnoughCredits,
  calculateRemainingCredits,
  getAllPlans,
  applyCreditTransaction,
  deductCredits,
  addCredits,
  adjustCredits
};
