
const { getDatabase } = require("../config/database");

// NOVA AI: Permanent usage tracking service

const recordUsage = async (userId, details = {}) => {
  if (!userId) {
    throw new Error("User ID is required.");
  }

  const creditsUsed = Number(details.creditsUsed ?? 0);

  if (
    !Number.isSafeInteger(creditsUsed) ||
    creditsUsed < 0
  ) {
    throw new Error("Credits used must be a valid non-negative integer.");
  }

  const record = {
    user_id: userId,
    department: details.department || "general",
    action: details.action || "generation",
    credits_used: creditsUsed,
    provider: details.provider || null,
    model: details.model || null
  };

  const { data, error } = await getDatabase()
    .from("usage_records")
    .insert(record)
    .select()
    .single();

  if (error) {
    throw new Error(`Could not record usage: ${error.message}`);
  }

  return data;
};

// Retrieve permanent user usage records
const getUserUsage = async (userId, limit = 100) => {
  if (!userId) {
    throw new Error("User ID is required.");
  }

  if (
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > 1000
  ) {
    throw new Error("Limit must be between 1 and 1000.");
  }

  const { data, error } = await getDatabase()
    .from("usage_records")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    throw new Error(`Could not retrieve usage: ${error.message}`);
  }

  return data || [];
};

// Calculate total credits used across all records
const getTotalCreditsUsed = async (userId) => {
  if (!userId) {
    throw new Error("User ID is required.");
  }

  const database = getDatabase();
  const pageSize = 1000;
  let offset = 0;
  let total = 0;

  while (true) {
    const { data, error } = await database
      .from("usage_records")
      .select("credits_used")
      .eq("user_id", userId)
      .range(offset, offset + pageSize - 1);

    if (error) {
      throw new Error(
        `Could not calculate usage: ${error.message}`
      );
    }

    for (const record of data || []) {
      total += Number(record.credits_used);
    }

    if (!data || data.length < pageSize) {
      break;
    }

    offset += pageSize;
  }

  return total;
};

module.exports = {
  recordUsage,
  getUserUsage,
  getTotalCreditsUsed
};
