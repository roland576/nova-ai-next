
const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

let supabaseAuth = null;

if (supabaseUrl && supabaseAnonKey) {
  supabaseAuth = createClient(
    supabaseUrl,
    supabaseAnonKey,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
        detectSessionInUrl: false
      }
    }
  );
}

// NOVA AI: Verify Supabase authentication sessions
const authMiddleware = async (req, res, next) => {
  try {
    if (!supabaseAuth) {
      return res.status(503).json({
        success: false,
        message: "Authentication service is not configured."
      });
    }

    const authHeader = req.headers.authorization;

    if (
      !authHeader ||
      !authHeader.startsWith("Bearer ")
    ) {
      return res.status(401).json({
        success: false,
        message: "Authentication required."
      });
    }

    const token = authHeader.slice(7).trim();

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication token is missing."
      });
    }

    // Supabase verifies the token against its Auth service.
    const {
      data: { user },
      error
    } = await supabaseAuth.auth.getUser(token);

    if (error || !user) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired authentication session."
      });
    }

    req.user = {
      id: user.id,
      sub: user.id,
      email: user.email,
      role: user.role,
      app_metadata: user.app_metadata,
      user_metadata: user.user_metadata
    };

    return next();

  } catch (error) {
    console.error(
      "NOVA authentication verification failed:",
      error.message
    );

    return res.status(401).json({
      success: false,
      message: "Authentication could not be verified."
    });
  }
};

module.exports = authMiddleware;
