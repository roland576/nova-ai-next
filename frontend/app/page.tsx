
"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ArrowRight, User } from "lucide-react";
import { supabase } from "../lib/supabase";

const SPLASH_DURATION_MS = 2500;

export default function NovaAIExactMatch() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [isSignUp, setIsSignUp] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();

      if (!mounted) return;

      if (data.session) {
        router.replace("/dashboard");
        return;
      }

      setTimeout(() => {
        if (mounted) setCheckingSession(false);
      }, SPLASH_DURATION_MS);
    };

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session && mounted) {
        router.replace("/dashboard");
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const cleanEmail = email.trim().toLowerCase();

      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: {
            data: {
              full_name: fullName.trim(),
            },
          },
        });

        if (error) throw error;

        if (data.session) {
          router.replace("/dashboard");
        } else {
          setMessage(
            "Account created. Check your email for the confirmation link before signing in."
          );
          setIsSignUp(false);
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });

        if (error) throw error;

        router.replace("/dashboard");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Enter your email address first.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim().toLowerCase(),
        {
          redirectTo: `${window.location.origin}/reset-password`,
        }
      );

      if (error) throw error;

      setMessage("Password reset instructions have been sent if this email is registered.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to send reset email."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setMessage("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/dashboard`,
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  if (checkingSession) {
    return (
      <main style={styles.main}>
        <div style={{ textAlign: "center" }}>
          <NovaStar size={55} />
          <h1 style={{ marginTop: 24 }}>Welcome to NOVA AI</h1>
          <p style={{ color: "#94a3b8" }}>
            Your intelligent world of creation and innovation.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main style={styles.main}>
      <div style={styles.stars} />

      <section style={styles.card}>
        <NovaStar size={36} />

        <h1 style={styles.heading}>
          {isSignUp ? "Create your account" : "Welcome back"}
        </h1>

        <p style={styles.subtitle}>
          {isSignUp
            ? "Start your journey with NOVA AI."
            : "Sign in to continue to NOVA AI."}
        </p>

        {error && <p style={styles.error}>{error}</p>}
        {message && <p style={styles.success}>{message}</p>}

        <form onSubmit={handleSubmit}>
          {isSignUp && (
            <div style={styles.field}>
              <label style={styles.label}>Full name</label>
              <input
                style={styles.input}
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your name"
              />
            </div>
          )}

          <div style={styles.field}>
            <label style={styles.label}>Email address</label>
            <div style={{ position: "relative" }}>
              <User
                size={16}
                style={{
                  position: "absolute",
                  left: 13,
                  top: 14,
                  color: "#94a3b8",
                }}
              />
              <input
                style={{ ...styles.input, paddingLeft: 40 }}
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <div style={{ position: "relative" }}>
              <input
                style={{ ...styles.input, paddingRight: 45 }}
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                autoComplete={isSignUp ? "new-password" : "current-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.eye}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {!isSignUp && (
            <div style={{ textAlign: "right", marginBottom: 18 }}>
              <button
                type="button"
                onClick={handleForgotPassword}
                style={styles.textButton}
                disabled={loading}
              >
                Forgot password?
              </button>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={styles.primaryButton}
          >
            {loading
              ? "Please wait..."
              : isSignUp
                ? "Create account"
                : "Sign in"}
            <ArrowRight size={17} />
          </button>
        </form>

        <p style={styles.switchText}>
          {isSignUp
            ? "Already have an account? "
            : "Don't have an account? "}
          <button
            type="button"
            style={styles.textButton}
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError("");
              setMessage("");
            }}
          >
            {isSignUp ? "Sign in" : "Create account"}
          </button>
        </p>

        <div style={styles.separator}>OR</div>

        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={loading}
          style={styles.googleButton}
        >
          <GoogleG />
          Sign in with Google
        </button>
      </section>

      <p style={styles.footer}>THINK OF IT, BUILD IT HERE</p>
    </main>
  );
}

function NovaStar({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#38bdf8">
      <path d="M12 1.5L14.6 9.4L22.5 12L14.6 14.6L12 22.5L9.4 14.6L1.5 12L9.4 9.4L12 1.5Z" />
    </svg>
  );
}

function GoogleG() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24">
      <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z" />
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.7-.2-2.5H12v4.8h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
      <path fill="#FBBC05" d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.2-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 13.5s.6 4.5 1.6 6.5l3.7-2.8z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 21.1 7.4 24 12 24z" />
    </svg>
  );
}

const styles: Record<string, React.CSSProperties> = {
  main: {
    position: "fixed",
    inset: 0,
    minHeight: "100dvh",
    overflowY: "auto",
    background: "radial-gradient(circle at 50% 35%, #122a4c 0%, #080e1e 55%, #04060d 100%)",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    fontFamily: "Arial, sans-serif",
  },
  stars: {
    position: "fixed",
    inset: 0,
    pointerEvents: "none",
    backgroundImage: "radial-gradient(1.5px 1.5px at 15% 22%, white, transparent), radial-gradient(1.5px 1.5px at 78% 18%, #bae6fd, transparent)",
    backgroundSize: "320px 320px",
  },
  card: {
    position: "relative",
    width: "100%",
    maxWidth: 380,
    borderRadius: 28,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(18,25,44,0.92)",
    padding: "32px 24px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.75)",
    textAlign: "center",
  },
  heading: { fontSize: 24, margin: "14px 0 6px" },
  subtitle: { fontSize: 13, color: "#94a3b8", marginBottom: 24 },
  field: { textAlign: "left", marginBottom: 16 },
  label: { display: "block", fontSize: 12, color: "#cbd5e1", marginBottom: 7 },
  input: {
    width: "100%",
    boxSizing: "border-box",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "#0a0f1d",
    padding: "13px 14px",
    fontSize: 13,
    color: "#fff",
    outline: "none",
  },
  eye: {
    position: "absolute",
    right: 12,
    top: 12,
    background: "none",
    border: "none",
    color: "#94a3b8",
  },
  primaryButton: {
    width: "100%",
    border: "none",
    borderRadius: 12,
    background: "linear-gradient(90deg,#38bdf8,#60a5fa,#a78bfa)",
    padding: 14,
    fontSize: 13,
    fontWeight: 700,
    color: "#060b19",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    cursor: "pointer",
  },
  textButton: {
    background: "none",
    border: "none",
    color: "#38bdf8",
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer",
  },
  switchText: { marginTop: 20, fontSize: 12, color: "#94a3b8" },
  separator: { color: "#64748b", fontSize: 11, margin: "20px 0" },
  googleButton: {
    width: "100%",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "#0a0f1d",
    padding: 13,
    color: "#e2e8f0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    cursor: "pointer",
  },
  error: { color: "#fca5a5", fontSize: 12, marginBottom: 14 },
  success: { color: "#86efac", fontSize: 12, marginBottom: 14 },
  footer: {
    position: "relative",
    marginTop: 22,
    fontSize: 11,
    letterSpacing: 3,
    color: "#7dd3fc",
  },
};
