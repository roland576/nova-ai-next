
"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Fingerprint,
  ShieldCheck,
  User,
  Mail,
  Sparkles,
  LockKeyhole,
} from "lucide-react";

type AuthMode = "signin" | "signup";

const SPLASH_DURATION = 6000;

export default function NovaWelcome() {
  const [showSplash, setShowSplash] = useState(true);
  const [mode, setMode] = useState<AuthMode>("signin");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [savedEmail, setSavedEmail] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const storedEmail = localStorage.getItem("nova_saved_email");

    if (storedEmail) {
      setEmail(storedEmail);
      setSavedEmail(true);
    }

    const timer = window.setTimeout(() => {
      setShowSplash(false);
    }, SPLASH_DURATION);

    return () => window.clearTimeout(timer);
  }, []);

  const handleEmailChange = (value: string) => {
    setEmail(value);
    setMessage("");

    const storedEmail = localStorage.getItem("nova_saved_email");

    setSavedEmail(
      Boolean(
        storedEmail &&
          value.trim().toLowerCase() === storedEmail.toLowerCase()
      )
    );
  };

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setPassword("");
    setMessage("");
    setShowPassword(false);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      setMessage("Please complete all required fields.");
      return;
    }

    if (mode === "signup" && password.length < 8) {
      setMessage("Your password must contain at least 8 characters.");
      return;
    }

    if (mode === "signup" && !fullName.trim()) {
      setMessage("Please enter your full name.");
      return;
    }

    // Save the email only. Never store the password in localStorage.
    if (rememberMe) {
      localStorage.setItem("nova_saved_email", cleanEmail);
    } else {
      localStorage.removeItem("nova_saved_email");
    }

    // Real account creation and login will be connected to the backend.
    setMessage(
      mode === "signup"
        ? "Your account system is awaiting secure backend connection."
        : "Secure sign-in is awaiting backend connection."
    );
  };

  const handleGoogleSignIn = () => {
    setMessage(
      "Google sign-in will be activated when OAuth is connected."
    );
  };

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#060914] px-4 py-8 text-white">

      <style jsx global>{`
        @keyframes novaPulse {
          0%, 100% {
            transform: rotate(45deg) scale(1);
            box-shadow: 0 0 35px rgba(56, 189, 248, 0.2);
          }
          50% {
            transform: rotate(45deg) scale(1.07);
            box-shadow: 0 0 75px rgba(56, 189, 248, 0.55);
          }
        }

        @keyframes novaOrbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes novaOrbitReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        @keyframes novaFade {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes novaGlow {
          0%, 100% { opacity: .35; }
          50% { opacity: .8; }
        }

        .nova-pulse {
          animation: novaPulse 6s ease-in-out infinite;
        }

        .nova-orbit {
          animation: novaOrbit 30s linear infinite;
        }

        .nova-orbit-reverse {
          animation: novaOrbitReverse 38s linear infinite;
        }

        .nova-fade {
          animation: novaFade 1s ease-out both;
        }

        .nova-glow {
          animation: novaGlow 5s ease-in-out infinite;
        }

        .nova-stars {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(1.5px 1.5px at 20% 30%, rgba(255,255,255,.7), transparent),
            radial-gradient(1px 1px at 70% 20%, rgba(186,230,253,.6), transparent),
            radial-gradient(1.5px 1.5px at 40% 80%, rgba(255,255,255,.6), transparent),
            radial-gradient(1px 1px at 85% 65%, rgba(186,230,253,.7), transparent);
          background-size: 350px 350px;
        }

        @media (prefers-reduced-motion: reduce) {
          .nova-pulse,
          .nova-orbit,
          .nova-orbit-reverse,
          .nova-fade,
          .nova-glow {
            animation: none !important;
          }
        }
      `}</style>

      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="nova-stars" />

        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-indigo-600/20 blur-[100px]" />

        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-cyan-500/15 blur-[100px]" />

        <div className="nova-glow absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/5 blur-[90px]" />
      </div>

      {/* SPLASH SCREEN */}
      {showSplash && (
        <section className="nova-fade relative z-10 flex min-h-[82vh] w-full max-w-md flex-col items-center justify-between py-8 text-center">

          <div className="flex items-center gap-3">
            <NovaDiamond className="h-6 w-6 text-sky-400" />

            <span className="text-sm font-semibold tracking-[0.35em] text-slate-200">
              NOVA AI
            </span>
          </div>

          <div className="my-auto flex flex-col items-center">

            <div className="relative mb-10 flex h-64 w-64 items-center justify-center">

              <div className="nova-orbit absolute inset-0 rounded-full border border-sky-400/20" />

              <div className="nova-orbit-reverse absolute inset-5 rounded-full border border-indigo-400/20" />

              <div className="absolute inset-10 rounded-full border border-cyan-300/10" />

              <div className="nova-pulse relative flex h-28 w-28 items-center justify-center rounded-3xl border border-sky-300/50 bg-sky-400/10 backdrop-blur-md">

                <NovaDiamond className="h-14 w-14 -rotate-45 text-sky-300 drop-shadow-[0_0_18px_rgba(125,211,252,0.9)]" />

              </div>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-sky-300">
                Intelligence. Creation. Control.
              </p>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Welcome to <span className="text-sky-300">NOVA AI</span>
              </h1>

              <p className="mx-auto max-w-xs text-sm leading-7 text-slate-400">
                Your intelligent business operating system.
                One platform. Endless possibilities.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-medium tracking-wide text-sky-300">
              Think of it, build it here.
            </p>

            <p className="text-[10px] uppercase tracking-[0.3em] text-slate-600">
              The future of intelligent business
            </p>
          </div>
        </section>
      )}

      {/* AUTHENTICATION SCREEN */}
      {!showSplash && (
        <section className="nova-fade relative z-10 w-full max-w-md">

          <div className="mb-7 text-center">

            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-400/10 shadow-lg shadow-sky-500/10">
              <NovaDiamond className="h-8 w-8 text-sky-300" />
            </div>

            <h1 className="text-2xl font-bold tracking-tight">
              {mode === "signin" ? "Welcome back" : "Create your account"}
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              {mode === "signin"
                ? "Continue your journey with NOVA AI."
                : "Create your NOVA AI account and get started."}
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#11172b]/90 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8">

            {/* Sign in / Sign up selector */}
            <div className="mb-6 grid grid-cols-2 rounded-xl border border-white/10 bg-[#090f1e] p-1">
              <button
                type="button"
                onClick={() => switchMode("signin")}
                className={`rounded-lg py-2.5 text-sm font-semibold transition ${
                  mode === "signin"
                    ? "bg-sky-400 text-slate-950"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Sign In
              </button>

              <button
                type="button"
                onClick={() => switchMode("signup")}
                className={`rounded-lg py-2.5 text-sm font-semibold transition ${
                  mode === "signup"
                    ? "bg-sky-400 text-slate-950"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              {mode === "signup" && (
                <div>
                  <label className="mb-2 block text-xs font-medium text-slate-300">
                    Full name
                  </label>

                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                    <input
                      type="text"
                      required
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-white/10 bg-[#090f1e] py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-sky-400"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="mb-2 block text-xs font-medium text-slate-300">
                  Email address
                </label>

                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                  <input
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => handleEmailChange(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#090f1e] py-3.5 pl-11 pr-11 text-sm outline-none transition focus:border-sky-400"
                  />

                  {savedEmail && mode === "signin" && (
                    <CheckCircle2 className="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-400" />
                  )}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium text-slate-300">
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={mode === "signup" ? 8 : undefined}
                    autoComplete={
                      mode === "signup"
                        ? "new-password"
                        : "current-password"
                    }
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setMessage("");
                    }}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-white/10 bg-[#090f1e] py-3.5 pl-11 pr-12 text-sm outline-none transition focus:border-sky-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sky-300"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {mode === "signup" && (
                  <p className="mt-2 text-[11px] text-slate-500">
                    Use at least 8 characters.
                  </p>
                )}
              </div>

              {mode === "signin" && (
                <div className="flex items-center justify-between gap-2 pt-1">

                  <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-400">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="h-4 w-4 accent-sky-400"
                    />
                    Remember my email
                  </label>

                  <span className="text-[11px] text-slate-500">
                    30-day session planned
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="mt-3 flex w-full items-center justify-between rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 px-5 py-4 text-sm font-bold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:brightness-110 active:scale-[0.99]"
              >
                <span className="flex-1 text-center">
                  {mode === "signin" ? "Sign In to NOVA AI" : "Create My Account"}
                </span>

                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {message && (
              <div
                role="status"
                className="mt-4 rounded-xl border border-sky-400/20 bg-sky-400/10 p-3 text-center text-xs leading-5 text-sky-200"
              >
                {message}
              </div>
            )}

            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-[10px] uppercase tracking-widest text-slate-500">
                Or continue with
              </span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            {/* Google OAuth placeholder */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-[#090f1e] px-4 py-3.5 text-sm font-medium text-slate-200 transition hover:border-sky-400/40 hover:bg-white/5"
            >
              <GoogleIcon />
              Continue with Google
            </button>

            {/* Biometric integration placeholder */}
            <div className="mt-5 rounded-xl border border-white/10 bg-[#090f1e]/80 p-4">

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-400/10">
                  <Fingerprint className="h-5 w-5 text-sky-300" />
                </div>

                <div className="flex-1">
                  <p className="text-xs font-semibold text-slate-200">
                    Device biometrics
                  </p>

                  <p className="mt-1 text-[10px] text-slate-500">
                    Fingerprint or face verification
                  </p>
                </div>

                <ShieldCheck className="h-5 w-5 text-slate-500" />
              </div>

              <p className="mt-3 text-[10px] leading-5 text-slate-500">
                Secure biometric sign-in will be enabled after backend and
                device authentication setup.
              </p>
            </div>

            <p className="mt-6 text-center text-[10px] leading-5 text-slate-500">
              By continuing, you agree to NOVA AI's Terms of Service
              and Privacy Policy.
            </p>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest text-slate-600">
            <Sparkles className="h-3.5 w-3.5" />
            Built for intelligent business
          </div>
        </section>
      )}
    </main>
  );
}

function NovaDiamond({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.7-.2-2.5H12v4.8h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 21.1 7.4 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.2-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 13.5s.6 4.5 1.6 6.5l3.7-2.8z"
      />
      <path
        fill="#EA4335"
        d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"
      />
    </svg>
  );
}
