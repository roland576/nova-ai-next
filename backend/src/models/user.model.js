
const SUBSCRIPTION_DEFAULTS = {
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

// Validate user information
exports.validateUser = (user) => {
  if (!user || typeof user !== "object") {
    throw new Error("Valid user information is required.");
  }

  if (
    typeof user.email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email)
  ) {
    throw new Error("A valid email address is required.");
  }

  if (
    typeof user.fullName !== "string" ||
    !user.fullName.trim()
  ) {
    throw new Error("Full name is required.");
  }

  return true;
};

// Create a standardized user record
exports.createUserRecord = (user) => {
  exports.validateUser(user);

  const planName = (
    user.subscriptionPlan || "free"
  ).toLowerCase();

  const plan = SUBSCRIPTION_DEFAULTS[planName];

  if (!plan) {
    throw new Error("Invalid subscription plan.");
  }

  const now = new Date().toISOString();

  return {
    fullName: user.fullName.trim(),
    email: user.email.trim().toLowerCase(),
    subscriptionPlan: planName,
    creditsBalance: plan.monthlyCredits,
    accountStatus: "active",
    createdAt: now,
    updatedAt: now
  };
};

// Get available subscription defaults
exports.getSubscriptionDefaults = () => {
  return SUBSCRIPTION_DEFAULTS;
};
