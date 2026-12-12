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
    <main
      style={{
        position: "fixed",
        inset: 0,
        minHeight: "100dvh",
        width: "100vw",
        overflowY: "auto",
        overflowX: "hidden",
        backgroundColor: "#050811",
        backgroundImage:
          "radial-gradient(circle at 50% 35%, rgba(18, 42, 76, 0.65) 0%, rgba(8, 14, 30, 0.95) 55%, #04060d 100%)",
        color: "#ffffff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        userSelect: "none",
        zIndex: 9999,
      }}
    >
      <style>{`
        html, body {
          margin: 0 !important;
          padding: 0 !important;
          background-color: #050811 !important;
          color: #ffffff !important;
        }
        * {
          box-sizing: border-box;
        }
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
          from { transform: rotate(24deg); }
          to { transform: rotate(384deg); }
        }
        @keyframes orbitSpinReverse {
          from { transform: rotate(336deg); }
          to { transform: rotate(-24deg); }
        }
        @keyframes smoothReveal {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .emblem-diamond {
          animation: novaGlow 6s ease-in-out infinite;
        }
        .orbit-1 {
          animation: orbitSpin 28s linear infinite;
        }
        .orbit-2 {
          animation: orbitSpinReverse 36s linear infinite;
        }
        .smooth-reveal {
          animation: smoothReveal 0.6s ease-out forwards;
        }
      `}</style>

      {/* Ambient Starfield */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          backgroundImage:
            "radial-gradient(1.5px 1.5px at 15% 22%, rgba(255,255,255,0.65), transparent), radial-gradient(1.5px 1.5px at 78% 18%, rgba(186,230,253,0.6), transparent), radial-gradient(1px 1px at 32% 74%, rgba(255,255,255,0.5), transparent), radial-gradient(1.5px 1.5px at 84% 68%, rgba(125,211,252,0.6), transparent)",
          backgroundSize: "320px 320px",
        }}
      />

      {/* SCREEN 1: CALM 6-SECOND SPLASH SCREEN */}
      {view === "splash" && (
        <div
          className="smooth-reveal"
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            maxWidth: "380px",
            minHeight: "86vh",
            padding: "24px 0",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "0.28em",
              color: "#e2e8f0",
            }}
          >
            <NovaStar size={18} color="#38bdf8" />
            <span>NOVA AI</span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              margin: "auto 0",
            }}
          >
            <div
              style={{
                position: "relative",
                width: "240px",
                height: "240px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "24px",
              }}
            >
              <div
                className="orbit-1"
                style={{
                  position: "absolute",
                  width: "240px",
                  height: "130px",
                  borderRadius: "50%",
                  border: "1px solid rgba(56, 189, 248, 0.25)",
                }}
              />
              <div
                className="orbit-2"
                style={{
                  position: "absolute",
                  width: "240px",
                  height: "130px",
                  borderRadius: "50%",
                  border: "1px solid rgba(129, 140, 248, 0.25)",
                }}
              />
              <div
                className="emblem-diamond"
                style={{
                  position: "relative",
                  width: "108px",
                  height: "108px",
                  borderRadius: "26px",
                  border: "2px solid rgba(125, 211, 252, 0.85)",
                  backgroundColor: "rgba(11, 29, 54, 0.85)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: "rotate(45deg)",
                }}
              >
                <div style={{ transform: "rotate(-45deg)", display: "flex" }}>
                  <NovaStar size={46} color="#7dd3fc" />
                </div>
              </div>
            </div>

            <h1
              style={{
                fontSize: "28px",
                fontWeight: 700,
                color: "#ffffff",
                margin: "0 0 10px 0",
                letterSpacing: "-0.02em",
              }}
            >
              Welcome to NOVA AI
            </h1>
            <p
              style={{
                fontSize: "14px",
                color: "#cbd5e1",
                maxWidth: "260px",
                lineHeight: 1.5,
                margin: 0,
              }}
            >
              Your intelligent world of creation and innovation.
            </p>
          </div>

          <p
            style={{
              fontSize: "13px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: "#7dd3fc",
              textAlign: "center",
              margin: 0,
            }}
          >
            THINK OF IT, BUILD IT HERE
          </p>
        </div>
      )}

      {/* SCREEN 2: SIGN IN / SIGN UP CARD */}
      {view === "auth" && (
        <div
          className="smooth-reveal"
          style={{
            position: "relative",
            zIndex: 10,
            width: "100%",
            maxWidth: "380px",
            borderRadius: "28px",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            backgroundColor: "rgba(18, 25, 44, 0.88)",
            backdropFilter: "blur(20px)",
            padding: "32px 24px",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.75)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              marginBottom: "24px",
            }}
          >
            <NovaStar size={32} color="#38bdf8" />
            <h2
              style={{
                fontSize: "24px",
                fontWeight: 700,
                color: "#ffffff",
                margin: "12px 0 0 0",
              }}
            >
              {isSignUp ? "Create your account" : "Welcome back"}
            </h2>
            <p
              style={{
                fontSize: "13px",
                color: "#94a3b8",
                margin: "6px 0 0 0",
              }}
            >
              {isSignUp
                ? "Start your journey with NOVA AI."
                : "Sign in to continue to NOVA AI."}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {isSignUp && (
              <div style={{ marginBottom: "16px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: 500,
                    color: "#cbd5e1",
                    marginBottom: "6px",
                  }}
                >
                  Full name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your name"
                  style={{
                    width: "100%",
                    borderRadius: "12px",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    backgroundColor: "#0a0f1d",
                    padding: "12px 14px",
                    fontSize: "13px",
                    color: "#ffffff",
                    outline: "none",
                  }}
                />
              </div>
            )}

            <div style={{ marginBottom: "16px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "12px",
                  fontWeight: 500,
                  color: "#cbd5e1",
                  marginBottom: "6px",
                }}
              >
                Email address
              </label>
              <div
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: "12px",
                    color: "#94a3b8",
                    display: "flex",
                  }}
                >
                  <User size={16} />
                </span>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  placeholder="you@example.com"
                  style={{
                    width: "100%",
                    borderRadius: "12px",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    backgroundColor: "#0a0f1d",
                    padding: "12px 38px",
                    fontSize: "13px",
                    color: "#ffffff",
                    outline: "none",
                  }}
                />
                {isSavedAccount && !isSignUp && (
                  <span
                    style={{
                      position: "absolute",
                      right: "12px",
                      width: "18px",
                      height: "18px",
                      borderRadius: "50%",
                      backgroundColor: "#38bdf8",
                      color: "#050811",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Check size={11} strokeWidth={3} />
                  </span>
                )}
              </div>
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "12px",
                  fontWeight: 500,
                  color: "#cbd5e1",
                  marginBottom: "6px",
                }}
              >
                Password
              </label>
              <div
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete={isSignUp ? "new-password" : "current-password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  style={{
                    width: "100%",
                    borderRadius: "12px",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    backgroundColor: "#0a0f1d",
                    padding: "12px 38px 12px 14px",
                    fontSize: "13px",
                    color: "#ffffff",
                    outline: "none",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  style={{
                    position: "absolute",
                    right: "12px",
                    background: "none",
                    border: "none",
                    color: "#94a3b8",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {!isSignUp && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  margin: "4px 0 18px 0",
                }}
              >
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "11px",
                    color: "#cbd5e1",
                    cursor: "pointer",
                  }}
                >
                  <button
                    type="button"
                    role="switch"
                    aria-checked={rememberMe}
                    onClick={() => setRememberMe((prev) => !prev)}
                    style={{
                      position: "relative",
                      width: "34px",
                      height: "18px",
                      borderRadius: "999px",
                      border: "none",
                      backgroundColor: rememberMe ? "#38bdf8" : "#334155",
                      cursor: "pointer",
                      transition: "background 0.2s",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        top: "2px",
                        left: "2px",
                        width: "14px",
                        height: "14px",
                        borderRadius: "50%",
                        backgroundColor: "#ffffff",
                        transform: rememberMe
                          ? "translateX(16px)"
                          : "translateX(0px)",
                        transition: "transform 0.2s",
                      }}
                    />
                  </button>
                  <span>Keep me signed in for 30 days</span>
                </label>

                <button
                  type="button"
                  style={{
                    background: "none",
                    border: "none",
                    color: "#38bdf8",
                    fontSize: "11px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              style={{
                position: "relative",
                width: "100%",
                border: "none",
                borderRadius: "12px",
                backgroundImage:
                  "linear-gradient(90deg, #38bdf8 0%, #60a5fa 50%, #a78bfa 100%)",
                padding: "13px 16px",
                fontSize: "13px",
                fontWeight: 700,
                color: "#060b19",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 8px 25px rgba(56, 189, 248, 0.25)",
              }}
            >
              <span>{isSignUp ? "Create account" : "Sign in"}</span>
              <span
                style={{
                  position: "absolute",
                  right: "16px",
                  display: "flex",
                }}
              >
                <ArrowRight size={16} />
              </span>
            </button>
          </form>

          <p
            style={{
              marginTop: "16px",
              textAlign: "center",
              fontSize: "12px",
              color: "#94a3b8",
            }}
          >
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              type="button"
              onClick={() => setIsSignUp((prev) => !prev)}
              style={{
                background: "none",
                border: "none",
                color: "#38bdf8",
                fontSize: "12px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {isSignUp ? "Sign in" : "Create account"}
            </button>
          </p>

          <button
            type="button"
            onClick={() => completeSignIn(email || "user@gmail.com")}
            style={{
              marginTop: "16px",
              width: "100%",
              borderRadius: "12px",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              backgroundColor: "#0a0f1d",
              padding: "12px",
              fontSize: "13px",
              fontWeight: 500,
              color: "#e2e8f0",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
            }}
          >
            <GoogleG />
            <span>Sign in with Google</span>
          </button>
        </div>
      )}

      {/* SCREEN 3: SIGNED-IN WORKSPACE */}
      {view === "dashboard" && (
        <div
          className="smooth-reveal"
          style={{ position: "relative", zIndex: 10, textAlign: "center" }}
        >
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

function NovaStar({
  size = 24,
  color = "#38bdf8",
}: {
  size?: number;
  color?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      style={{ display: "block", flexShrink: 0, margin: "0 auto" }}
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
