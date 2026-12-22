// NOVA AI Credits Service

const CREDIT_PLANS = {
  free: {
    name: "Free",
    monthlyCredits: 50
  },

  pro: {
    name: "Pro",
    monthlyCredits: 2500
  },

  builder: {
    name: "Builder",
    monthlyCredits: 7500
  },

  enterprise: {
    name: "Enterprise",
    monthlyCredits: 30000
  }
};

// Get plan information
exports.getPlan = (planName) => {
  const plan = CREDIT_PLANS[
    String(planName).toLowerCase()
  ];

  return plan || null;
};

// Get monthly credit allowance
exports.getCreditAllowance = (planName) => {
  const plan = exports.getPlan(planName);

  return plan ? plan.monthlyCredits : 0;
};

// Check whether a user has enough credits
exports.hasEnoughCredits = (balance, cost) => {
  return (
    Number.isFinite(balance) &&
    Number.isFinite(cost) &&
    balance >= 0 &&
    cost > 0 &&
    balance >= cost
  );
};

// Calculate remaining credits
exports.calculateRemainingCredits = (
  balance,
  cost
) => {
  if (!exports.hasEnoughCredits(balance, cost)) {
    return null;
  }

  return balance - cost;
};

// Return all available plans
exports.getAllPlans = () => {
  return CREDIT_PLANS;
};
