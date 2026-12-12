"use client";

import React, { useState, useEffect } from "react";
import { Eye, EyeOff, ArrowRight, User, Check } from "lucide-react";

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
const SPLASH_DURATION_MS = 6000;

export default function NovaAIExactMatch() {
  const [view, setView] = useState<"splash" | "auth" | "dashboard">("splash");
  const [isSignUp, setIsSignUp] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isSavedAccount, setIsSavedAccount] = useState(false);

  useEffect(() => {
    const savedEmail = localStorage.getItem("nova_saved_email");
    const sessionRaw = localStorage.getItem("nova_session");

    if (savedEmail) {
      setEmail(savedEmail);
      setIsSavedAccount(true);
    }

    const timer = setTimeout(() => {
      if (sessionRaw) {
        try {
          const session = JSON.parse(sessionRaw);
          if (Date.now() - session.lastActive < THIRTY_DAYS_MS) {
            localStorage.setItem(
              "nova_session",
              JSON.stringify({ ...session, lastActive: Date.now() })
            );
            setView("dashboard");
            return;
          }
          localStorage.removeItem("nova_session");
        } catch {
          localStorage.removeItem("nova_session");
        }
      }
      setView("auth");
    }, SPLASH_DURATION_MS);

    return () => clearTimeout(timer);
  }, []);

  const handleEmailChange = (val: string) => {
    setEmail(val);
    const savedEmail = localStorage.getItem("nova_saved_email");
    if (
      !isSignUp &&
      savedEmail &&
      val.trim().toLowerCase() === savedEmail.toLowerCase()
    ) {
      setIsSavedAccount(true);
      completeSignIn(val.trim());
    } else {
      setIsSavedAccount(false);
    }
  };

  const completeSignIn = (userEmail: string) => {
    if (rememberMe) {
      localStorage.setItem("nova_saved_email", userEmail);
      localStorage.setItem(
        "nova_session",
        JSON.stringify({ email: userEmail, lastActive: Date.now() })
      );
    }
    setView("dashboard");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    completeSignIn(email.trim());
  };

  return (
    <main className="nova-root">
      <style jsx global>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        body {
          background-color: #050811;
          color: #ffffff;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
            Helvetica, Arial, sans-serif;
        }
        .nova-root {
          position: relative;
          min-height: 100vh;
          width: 100%;
          overflow: hidden;
          background: radial-gradient(
            circle at 50% 35%,
            rgba(18, 42, 76, 0.65) 0%,
            rgba(8, 14, 30, 0.95) 55%,
            #04060d 100%
          );
          color: #ffffff;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 20px;
          user-select: none;
        }
        .nova-stars {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background-image: radial-gradient(
              1.5px 1.5px at 15% 22%,
              rgba(255, 255, 255, 0.65),
              transparent
            ),
            radial-gradient(
              1.5px 1.5px at 78% 18%,
              rgba(186, 230, 253, 0.6),
              transparent
            ),
            radial-gradient(
              1px 1px at 32% 74%,
              rgba(255, 255, 255, 0.5),
              transparent
            ),
            radial-gradient(
              1.5px 1.5px at 84% 68%,
              rgba(125, 211, 252, 0.6),
              transparent
            ),
            radial-gradient(
              1px 1px at 52% 12%,
              rgba(255, 255, 255, 0.5),
              transparent
            );
          background-size: 320px 320px;
        }

        /* SPLASH VIEW */
        .splash-container {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          max-width: 380px;
          min-height: 86vh;
          padding: 24px 0;
          animation: fadeIn 0.8s ease-out forwards;
        }
        .brand-header {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.28em;
          color: #e2e8f0;
        }
        .splash-center {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          margin: auto 0;
        }
        .orbit-stage {
          position: relative;
          width: 240px;
          height: 240px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
        }
        .orbit-1 {
          position: absolute;
          width: 240px;
          height: 130px;
          border-radius: 50%;
          border: 1px solid rgba(56, 189, 248, 0.25);
          animation: orbitSpin 28s linear infinite;
        }
        .orbit-2 {
          position: absolute;
          width: 240px;
          height: 130px;
          border-radius: 50%;
          border: 1px solid rgba(129, 140, 248, 0.25);
          animation: orbitSpinReverse 36s linear infinite;
        }
        .emblem-diamond {
          position: relative;
          width: 108px;
          height: 108px;
          border-radius: 26px;
          border: 2px solid rgba(125, 211, 252, 0.85);
          background: rgba(11, 29, 54, 0.85);
          display: flex;
          align-items: center;
          justify-content: center;
          animation: novaGlow 6s ease-in-out infinite;
        }
        .splash-title {
          font-size: 28px;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 10px;
          letter-spacing: -0.02em;
        }
        .splash-sub {
          font-size: 14px;
          color: #cbd5e1;
          max-width: 260px;
          line-height: 1.5;
        }
        .splash-slogan {
          font-size: 13px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: #7dd3fc;
          text-align: center;
        }

        /* AUTH CARD */
        .auth-card {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 380px;
          border-radius: 28px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(18, 25, 44, 0.85);
          backdrop-filter: blur(20px);
          padding: 32px 24px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.75);
          animation: fadeIn 0.6s ease-out forwards;
        }
        .auth-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          margin-bottom: 24px;
        }
        .auth-title {
          font-size: 24px;
          font-weight: 700;
          color: #ffffff;
          margin-top: 12px;
        }
        .auth-sub {
          font-size: 13px;
          color: #94a3b8;
          margin-top: 6px;
        }
        .form-group {
          margin-bottom: 16px;
        }
        .form-label {
          display: block;
          font-size: 12px;
          font-weight: 500;
          color: #cbd5e1;
          margin-bottom: 6px;
        }
        .input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }
        .nova-input {
          width: 100%;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: #0a0f1d;
          padding: 12px 38px;
          font-size: 13px;
          color: #ffffff;
          outline: none;
        }
        .nova-input.no-left-icon {
          padding-left: 14px;
        }
        .nova-input:focus {
          border-color: #38bdf8;
        }
        .input-icon-left {
          position: absolute;
          left: 12px;
          color: #94a3b8;
          display: flex;
        }
        .input-icon-right {
          position: absolute;
          right: 12px;
          background: none;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          display: flex;
          align-items: center;
        }
        .saved-badge {
          position: absolute;
          right: 12px;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #38bdf8;
          color: #050811;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .options-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin: 4px 0 18px 0;
        }
        .toggle-label {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          color: #cbd5e1;
          cursor: pointer;
        }
        .switch-btn {
          position: relative;
          width: 34px;
          height: 18px;
          border-radius: 999px;
          border: none;
          background: #334155;
          cursor: pointer;
          transition: background 0.2s;
        }
        .switch-btn.active {
          background: #38bdf8;
        }
        .switch-knob {
          position: absolute;
          top: 2px;
          left: 2px;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #ffffff;
          transition: transform 0.2s;
        }
        .switch-btn.active .switch-knob {
          transform: translateX(16px);
        }
        .link-btn {
          background: none;
          border: none;
          color: #38bdf8;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
        }
        .primary-btn {
          position: relative;
          width: 100%;
          border: none;
          border-radius: 12px;
          background: linear-gradient(90deg, #38bdf8 0%, #60a5fa 50%, #a78bfa 100%);
          padding: 13px 16px;
          font-size: 13px;
          font-weight: 700;
          color: #060b19;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 25px rgba(56, 189, 248, 0.25);
        }
        .primary-btn-arrow {
          position: absolute;
          right: 16px;
          display: flex;
        }
        .switch-mode-text {
          margin-top: 16px;
          text-align: center;
          font-size: 12px;
          color: #94a3b8;
        }
        .google-btn {
          margin-top: 16px;
          width: 100%;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: #0a0f1d;
          padding: 12px;
          font-size: 13px;
          font-weight: 500;
          color: #e2e8f0;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }
        .google-btn:hover {
          background: rgba(255, 255, 255, 0.05);
        }

        /* KEYFRAMES */
        @keyframes novaGlow {
          0%, 100% {
            transform: rotate(45deg) scale(1);
            box-shadow: 0 0 30px rgba(56, 189, 248, 0.35),
              inset 0 0 20px rgba(56, 189, 248, 0.25);
          }
          50% {
            transform: rotate(45deg) scale(1.06);
            box-shadow: 0 0 60px rgba(56, 189, 248, 0.65),
              inset 0 0 30px rgba(56, 189, 248, 0.45);
          }
        }
        @keyframes orbitSpin {
          from {
            transform: rotate(24deg);
          }
          to {
            transform: rotate(384deg);
          }
        }
        @keyframes orbitSpinReverse {
          from {
            transform: rotate(336deg);
          }
          to {
            transform: rotate(-24deg);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <div className="nova-stars" />

      {/* SCREEN 1: 6-SECOND SPLASH SCREEN */}
      {view === "splash" && (
        <div className="splash-container">
          <div className="brand-header">
            <NovaStar size={18} color="#38bdf8" />
            <span>NOVA AI</span>
          </div>

          <div className="splash-center">
            <div className="orbit-stage">
              <div className="orbit-1" />
              <div className="orbit-2" />
              <div className="emblem-diamond">
                <div style={{ transform: "rotate(-45deg)", display: "flex" }}>
                  <NovaStar size={46} color="#7dd3fc" />
                </div>
              </div>
            </div>

            <h1 className="splash-title">Welcome to NOVA AI</h1>
            <p className="splash-sub">
              Your intelligent world of creation and innovation.
            </p>
          </div>

          <p className="splash-slogan">THINK OF IT, BUILD IT HERE</p>
        </div>
      )}

      {/* SCREEN 2: SIGN IN / SIGN UP CARD */}
      {view === "auth" && (
        <div className="auth-card">
          <div className="auth-header">
            <NovaStar size={32} color="#38bdf8" />
            <h2 className="auth-title">
              {isSignUp ? "Create your account" : "Welcome back"}
            </h2>
            <p className="auth-sub">
              {isSignUp
                ? "Start your journey with NOVA AI."
                : "Sign in to continue to NOVA AI."}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {isSignUp && (
              <div className="form-group">
                <label className="form-label">Full name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your name"
                  className="nova-input no-left-icon"
                />
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Email address</label>
              <div className="input-wrap">
                <span className="input-icon-left">
                  <User size={16} />
                </span>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  placeholder="you@example.com"
                  className="nova-input"
                />
                {isSavedAccount && !isSignUp && (
                  <span className="saved-badge">
                    <Check size={11} strokeWidth={3} />
                  </span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-wrap">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete={isSignUp ? "new-password" : "current-password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="nova-input no-left-icon"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="input-icon-right"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {!isSignUp && (
              <div className="options-row">
                <label className="toggle-label">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={rememberMe}
                    onClick={() => setRememberMe((prev) => !prev)}
                    className={`switch-btn ${rememberMe ? "active" : ""}`}
                  >
                    <span className="switch-knob" />
                  </button>
                  <span>Keep me signed in for 30 days</span>
                </label>

                <button type="button" className="link-btn">
                  Forgot password?
                </button>
              </div>
            )}

            <button type="submit" className="primary-btn">
              <span>{isSignUp ? "Create account" : "Sign in"}</span>
              <span className="primary-btn-arrow">
                <ArrowRight size={16} />
              </span>
            </button>
          </form>

          <p className="switch-mode-text">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              type="button"
              onClick={() => setIsSignUp((prev) => !prev)}
              className="link-btn"
            >
              {isSignUp ? "Sign in" : "Create account"}
            </button>
          </p>

          <button
            type="button"
            onClick={() => completeSignIn(email || "user@gmail.com")}
            className="google-btn"
          >
            <GoogleG />
            <span>Sign in with Google</span>
          </button>
        </div>
      )}

      {/* SCREEN 3: SIGNED-IN WORKSPACE */}
      {view === "dashboard" && (
        <div style={{ position: "relative", zIndex: 10, textAlign: "center" }}>
          <NovaStar size={40} color="#38bdf8" />
          <h2 style={{ fontSize: "20px", fontWeight: 700, marginTop: "12px" }}>
            Welcome to NOVA AI
          </h2>
          <p style={{ fontSize: "13px", color: "#94a3b8", marginTop: "6px" }}>
            Signed in as <span style={{ color: "#7dd3fc" }}>{email}</span>
          </p>
          <button
            onClick={() => {
              localStorage.removeItem("nova_session");
              setView("auth");
            }}
            style={{
              marginTop: "16px",
              padding: "8px 16px",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.15)",
              background: "transparent",
              color: "#cbd5e1",
              fontSize: "12px",
              cursor: "pointer",
            }}
          >
            Sign out
          </button>
        </div>
      )}
    </main>
  );
}

function NovaStar({ size = 24, color = "#38bdf8" }: { size?: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      style={{ display: "block", flexShrink: 0 }}
    >
      <path d="M12 1.5L14.6 9.4L22.5 12L14.6 14.6L12 22.5L9.4 14.6L1.5 12L9.4 9.4L12 1.5Z" />
    </svg>
  );
}

function GoogleG() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
      <path
        fill="#EA4335"
        d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"
      />
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.7-.2-2.5H12v4.8h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
      />
      <path
        fill="#FBBC05"
        d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.2-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 13.5s.6 4.5 1.6 6.5l3.7-2.8z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 21.1 7.4 24 12 24z"
      />
    </svg>
  );
}
