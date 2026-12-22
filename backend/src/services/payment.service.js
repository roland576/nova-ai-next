// NOVA AI Payment Service

const SUBSCRIPTION_PLANS = {
  free: {
    name: "Free",
    priceUSD: 0,
    monthlyCredits: 50
  },

  pro: {
    name: "Pro",
    priceUSD: 20,
    monthlyCredits: 2500
  },

  builder: {
    name: "Builder",
    priceUSD: 49,
    monthlyCredits: 7500
  },

  enterprise: {
    name: "Enterprise",
    priceUSD: 149,
    monthlyCredits: 30000
  }
};

const PAYMENT_METHODS = [
  "mtn_mobile_money",
  "airtel_money",
  "visa",
  "mastercard"
];

// Get subscription plans
exports.getSubscriptionPlans = () => {
  return SUBSCRIPTION_PLANS;
};

// Get one subscription plan
exports.getSubscriptionPlan = (planName) => {
  if (typeof planName !== "string") {
    return null;
  }

  return SUBSCRIPTION_PLANS[
    planName.toLowerCase()
  ] || null;
};

// Get supported payment methods
exports.getPaymentMethods = () => {
  return PAYMENT_METHODS;
};

// Validate a payment request
exports.validatePaymentRequest = ({
  plan,
  paymentMethod,
  currency
}) => {
  const selectedPlan =
    exports.getSubscriptionPlan(plan);

  if (!selectedPlan || plan.toLowerCase() === "free") {
    throw new Error("Invalid paid subscription plan.");
  }

  if (!PAYMENT_METHODS.includes(paymentMethod)) {
    throw new Error("Unsupported payment method.");
  }

  if (!["USD", "UGX"].includes(currency)) {
    throw new Error("Unsupported payment currency.");
  }

  return {
    plan: selectedPlan.name,
    paymentMethod,
    currency,
    amountUSD: selectedPlan.priceUSD,
    monthlyCredits: selectedPlan.monthlyCredits
  };
};

// Payment provider integration
exports.createPayment = async (paymentDetails) => {
  exports.validatePaymentRequest(paymentDetails);

  const error = new Error(
    "Payment provider integration is not connected yet."
  );

  error.statusCode = 503;

  throw error;
};

// Verify payment
exports.verifyPayment = async (transactionId) => {
  if (
    typeof transactionId !== "string" ||
    !transactionId.trim()
  ) {
    throw new Error("A valid transaction ID is required.");
  }

  const error = new Error(
    "Payment verification provider is not connected yet."
  );

  error.statusCode = 503;

  throw error;
};
