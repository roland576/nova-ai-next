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
    <main className="relative min-h-screen w-full overflow-hidden bg-[#050811] text-white flex flex-col items-center justify-center px-5 select-none font-sans">
      <style jsx global>{`
        @keyframes novaGlow {
          0%, 100% {
            transform: rotate(45deg) scale(1);
            box-shadow: 0 0 30px rgba(56, 189, 248, 0.35),
              inset 0 0 20px rgba(56, 189, 248, 0.25);
          }
          50% {
            transform: rotate(45deg) scale(1.05);
            box-shadow: 0 0 55px rgba(56, 189, 248, 0.65),
              inset 0 0 30px rgba(56, 189, 248, 0.45);
          }
        }
        @keyframes orbitSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes orbitSpinReverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }
        .nova-emblem-box {
          animation: novaGlow 6s ease-in-out infinite;
        }
        .orbit-ring-1 {
          animation: orbitSpin 28s linear infinite;
        }
        .orbit-ring-2 {
          animation: orbitSpinReverse 36s linear infinite;
        }
        .space-bg {
          background: radial-gradient(
            circle at 50% 38%,
            rgba(18, 42, 76, 0.55) 0%,
            rgba(8, 14, 30, 0.92) 52%,
            #04060d 100%
          );
        }
        .starfield {
          background-image: radial-gradient(1px 1px at 15% 22%, rgba(255, 255, 255, 0.55), transparent),
            radial-gradient(1.5px 1.5px at 78% 18%, rgba(186, 230, 253, 0.5), transparent),
            radial-gradient(1px 1px at 32% 74%, rgba(255, 255, 255, 0.45), transparent),
            radial-gradient(1px 1px at 84% 68%, rgba(125, 211, 252, 0.5), transparent),
            radial-gradient(1px 1px at 52% 12%, rgba(255, 255, 255, 0.4), transparent);
          background-size: 320px 320px;
        }
      `}</style>

      {/* Deep Cosmic Background */}
      <div className="pointer-events-none absolute inset-0 space-bg">
        <div className="absolute inset-0 starfield opacity-80" />
      </div>

      {/* SCREEN 1: 6-SECOND SPLASH SCREEN */}
      {view === "splash" && (
        <div className="relative z-10 flex flex-col items-center justify-between w-full max-w-sm min-h-[88vh] py-8">
          <div className="flex items-center gap-2 text-sm font-medium tracking-[0.28em] text-slate-200/90">
            <NovaStar className="w-4 h-4 text-sky-400" />
            <span>NOVA AI</span>
          </div>

          <div className="flex flex-col items-center text-center my-auto">
            <div className="relative flex items-center justify-center w-64 h-64 mb-6">
              <div className="absolute w-64 h-36 rounded-[100%] border border-sky-400/20 rotate-[24deg] orbit-ring-1" />
              <div className="absolute w-64 h-36 rounded-[100%] border border-indigo-400/20 -rotate-[24deg] orbit-ring-2" />
              <div className="absolute w-52 h-52 rounded-full border border-sky-300/10" />

              <div className="nova-emblem-box relative flex items-center justify-center w-28 h-28 rounded-[26px] border-2 border-sky-300/80 bg-[#0b1d36]/80 backdrop-blur-md">
                <NovaStar className="w-12 h-12 -rotate-45 text-sky-300 drop-shadow-[0_0_14px_rgba(125,211,252,0.95)]" />
              </div>
            </div>

            <h1 className="text-[28px] sm:text-3xl font-bold tracking-tight text-white mb-3">
              Welcome to NOVA AI
            </h1>
            <p className="text-sm text-slate-300/85 max-w-[260px] leading-relaxed">
              Your intelligent world of creation and innovation.
            </p>
          </div>

          {/* Bottom Slogan in Uppercase */}
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-sky-300/90 text-center">
            THINK OF IT, BUILD IT HERE
          </p>
        </div>
      )}

      {/* SCREEN 2: SIGN IN / SIGN UP CARD */}
      {view === "auth" && (
        <div className="relative z-10 w-full max-w-[380px] rounded-[28px] border border-white/10 bg-[#12192c]/80 backdrop-blur-2xl px-6 py-8 shadow-[0_20px_60px_rgba(0,0,0,0.75)]">
          <div className="flex flex-col items-center text-center mb-7">
            <NovaStar className="w-8 h-8 text-sky-400 mb-3 drop-shadow-[0_0_10px_rgba(56,189,248,0.6)]" />
            <h2 className="text-2xl font-bold text-white tracking-tight">
              {isSignUp ? "Create your account" : "Welcome back"}
            </h2>
            <p className="text-xs text-slate-400 mt-1.5">
              {isSignUp
                ? "Start your journey with NOVA AI."
                : "Sign in to continue to NOVA AI."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Full name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-white/10 bg-[#0a0f1d] px-3.5 py-3 text-xs text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>
            )}

            {/* Email Input */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Email address
              </label>
              <div className="relative flex items-center">
                <User className="absolute left-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-[#0a0f1d] pl-10 pr-10 py-3 text-xs text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                />
                {isSavedAccount && !isSignUp && (
                  <span className="absolute right-3 flex items-center justify-center w-4 h-4 rounded-full bg-sky-400 text-[#050811]">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                )}
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Password
              </label>
              <div className="relative flex items-center">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete={isSignUp ? "new-password" : "current-password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-white/10 bg-[#0a0f1d] pl-3.5 pr-10 py-3 text-xs text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3.5 text-slate-400 hover:text-sky-300 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* 30-Day Persistence & Forgot Password */}
            {!isSignUp && (
              <div className="flex items-center justify-between pt-0.5">
                <label className="flex items-center gap-2 cursor-pointer">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={rememberMe}
                    onClick={() => setRememberMe((prev) => !prev)}
                    className={`relative inline-flex h-4 w-8 items-center rounded-full transition-colors ${
                      rememberMe ? "bg-sky-400" : "bg-slate-700"
                    }`}
                  >
                    <span
                      className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                        rememberMe ? "translate-x-4" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                  <span className="text-[11px] text-slate-300">
                    Keep me signed in for 30 days
                  </span>
                </label>

                <button
                  type="button"
                  className="text-[11px] text-sky-400 hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            )}

            {/* Primary CTA Button */}
            <button
              type="submit"
              className="mt-2 relative flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#38bdf8] via-[#60a5fa] to-[#a78bfa] py-3 text-xs font-semibold text-[#060b19] shadow-lg shadow-sky-500/20 hover:opacity-95 transition-opacity"
            >
              <span>{isSignUp ? "Create account" : "Sign in"}</span>
              <ArrowRight className="absolute right-4 w-4 h-4" />
            </button>
          </form>

          {/* Toggle Sign In / Sign Up */}
          <p className="mt-4 text-center text-[11px] text-slate-400">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              type="button"
              onClick={() => setIsSignUp((prev) => !prev)}
              className="font-semibold text-sky-400 hover:underline"
            >
              {isSignUp ? "Sign in" : "Create account"}
            </button>
          </p>

          {/* Google Sign In Button */}
          <div className="mt-4">
            <button
              type="button"
              onClick={() => completeSignIn(email || "user@gmail.com")}
              className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-[#0a0f1d] py-3 text-xs font-medium text-slate-200 hover:bg-white/5 transition-colors"
            >
              <GoogleG />
              <span>Sign in with Google</span>
            </button>
          </div>
        </div>
      )}

      {/* SCREEN 3: SIGNED-IN WORKSPACE */}
      {view === "dashboard" && (
        <div className="relative z-10 text-center space-y-4">
          <NovaStar className="w-10 h-10 text-sky-400 mx-auto" />
          <h2 className="text-xl font-bold">Welcome to NOVA AI</h2>
          <p className="text-xs text-slate-400">
            Signed in as <span className="text-sky-300">{email}</span>
          </p>
          <button
            onClick={() => {
              localStorage.removeItem("nova_session");
              setView("auth");
            }}
            className="rounded-xl border border-white/15 px-4 py-2 text-xs text-slate-300 hover:bg-white/10"
          >
            Sign out
          </button>
        </div>
      )}
    </main>
  );
}

function NovaStar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 1.5L14.6 9.4L22.5 12L14.6 14.6L12 22.5L9.4 14.6L1.5 12L9.4 9.4L12 1.5Z" />
    </svg>
  );
}

function GoogleG() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24">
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
