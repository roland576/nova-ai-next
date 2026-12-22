
const usageRecords = new Map();

// Record AI usage
exports.recordUsage = (userId, details = {}) => {
  if (!userId) {
    throw new Error("User ID is required.");
  }

  const record = {
    userId,
    department: details.department || "general",
    action: details.action || "generation",
    creditsUsed: Number(details.creditsUsed) || 0,
    currency: details.currency || "USD",
    createdAt: new Date().toISOString()
  };

  if (record.creditsUsed < 0) {
    throw new Error("Usage cannot be negative.");
  }

  const records = usageRecords.get(userId) || [];

  records.push(record);
  usageRecords.set(userId, records);

  return record;
};

// Retrieve user usage
exports.getUserUsage = (userId) => {
  if (!userId) {
    throw new Error("User ID is required.");
  }

  return usageRecords.get(userId) || [];
};

// Calculate total credits used
exports.getTotalCreditsUsed = (userId) => {
  const records = exports.getUserUsage(userId);

  return records.reduce(
    (total, record) => total + record.creditsUsed,
    0
  );
};
