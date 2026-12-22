const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

let supabase = null;

if (supabaseUrl && supabaseServiceKey) {
  supabase = createClient(
    supabaseUrl,
    supabaseServiceKey,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    }
  );
}

const isDatabaseConfigured = () => {
  return Boolean(supabase);
};

const getDatabase = () => {
  if (!supabase) {
    throw new Error(
      "Supabase database is not configured. Check backend environment variables."
    );
  }

  return supabase;
};

module.exports = {
  supabase,
  getDatabase,
  isDatabaseConfigured
};
