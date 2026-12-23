
const express = require("express");
const { createClient } = require("@supabase/supabase-js");

const router = express.Router();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    })
  : null;

const requireSupabase = (req, res, next) => {
  if (!supabase) {
    return res.status(503).json({
      success: false,
      message: "NOVA authentication is not configured."
    });
  }

  next();
};

// AUTHENTICATION STATUS
router.get("/status", (req, res) => {
  res.json({
    service: "NOVA AI Authentication",
    status: supabase ? "configured" : "setup_required"
  });
});

// USER REGISTRATION
router.post("/register", requireSupabase, async (req, res) => {
  try {
    const { fullName, email, password } = req.body || {};

    if (
      typeof fullName !== "string" ||
      !fullName.trim() ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof password !== "string" ||
      password.length < 12 ||
      password.length > 128
    ) {
      return res.status(400).json({
        success: false,
        message: "Provide a valid name, email and password of 12–128 characters."
      });
    }

    const { data, error } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: {
        data: {
          full_name: fullName.trim()
        }
      }
    });

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    res.status(201).json({
      success: true,
      message: "Registration received. Check your email for verification.",
      user: data.user
        ? {
            id: data.user.id,
            email: data.user.email
          }
        : null,
      emailConfirmationRequired: !data.session
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Registration could not be completed."
    });
  }
});

// USER LOGIN
router.post("/login", requireSupabase, async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    const { data, error } =
      await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password
      });

    if (error) {
      return res.status(401).json({
        success: false,
        message: "Invalid login details or email not verified."
      });
    }

    res.json({
      success: true,
      message: "NOVA AI login successful.",
      user: {
        id: data.user.id,
        email: data.user.email
      },
      session: {
        accessToken: data.session.access_token,
        refreshToken: data.session.refresh_token,
        expiresAt: data.session.expires_at
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Login could not be completed."
    });
  }
});

module.exports = router;
