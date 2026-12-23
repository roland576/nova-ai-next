
const { getDatabase } = require("../config/database");

// NOVA AI: Permanent user profile service
// Supabase PostgreSQL is the source of truth.

const PROFILE_FIELDS = [
  "id",
  "full_name",
  "email",
  "subscription_plan",
  "credits_balance",
  "account_status",
  "created_at",
  "updated_at"
];

const getUserById = async (userId) => {
  if (!userId) {
    throw new Error("A user ID is required.");
  }

  const { data, error } = await getDatabase()
    .from("profiles")
    .select(PROFILE_FIELDS.join(", "))
    .eq("id", userId)
    .maybeSingle();

  if (error) {
    throw new Error(`Could not retrieve user: ${error.message}`);
  }

  return data;
};

const getUserByEmail = async (email) => {
  if (!email || typeof email !== "string") {
    throw new Error("A valid email is required.");
  }

  const { data, error } = await getDatabase()
    .from("profiles")
    .select(PROFILE_FIELDS.join(", "))
    .ilike("email", email.trim())
    .maybeSingle();

  if (error) {
    throw new Error(`Could not retrieve user: ${error.message}`);
  }

  return data;
};

const updateUser = async (userId, updates = {}) => {
  if (!userId) {
    throw new Error("A user ID is required.");
  }

  const allowedFields = ["full_name"];

  const safeUpdates = {};

  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(updates, field)) {
      safeUpdates[field] = updates[field];
    }
  }

  if (Object.keys(safeUpdates).length === 0) {
    throw new Error("No permitted profile changes were supplied.");
  }

  const { data, error } = await getDatabase()
    .from("profiles")
    .update(safeUpdates)
    .eq("id", userId)
    .select(PROFILE_FIELDS.join(", "))
    .maybeSingle();

  if (error) {
    throw new Error(`Could not update user: ${error.message}`);
  }

  if (!data) {
    throw new Error("User profile was not found.");
  }

  return data;
};

module.exports = {
  getUserById,
  getUserByEmail,
  updateUser
};
