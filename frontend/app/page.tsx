
'use client';

import { useEffect, useState } from 'react';

type Screen = 'splash' | 'welcome' | 'onboarding' | 'auth';

const introductions = [
  {
    number: '01',
    title: 'One Intelligent World',
    description:
      'Connect powerful AI models and bring intelligence together in one unified workspace.',
    symbol: '✦',
  },
  {
    number: '02',
    title: 'Your AI Workforce',
    description:
      'Create intelligent agents to support business operations, workflows and productivity.',
    symbol: '◈',
  },
  {
    number: '03',
    title: 'Imagine. Create. Build.',
    description:
      'Explore creative tools, intelligent automation and a new world of possibilities.',
    symbol: '✧',
  },
];

export default function Home() {
  const [screen, setScreen] = useState<Screen>('splash');
  const [introIndex, setIntroIndex] = useState(0);
  const [accountMode, setAccountMode] = useState<'login' | 'signup'>('login');

  useEffect(() => {
    let duration = 0;

    if (screen === 'splash') duration = 3200;
    if (screen === 'welcome') duration = 2600;
    if (screen === 'onboarding') duration = 4200;

    if (!duration) return;

    const timer = setTimeout(() => {
      if (screen === 'splash') {
        setScreen('welcome');
      } else if (screen === 'welcome') {
        setScreen('onboarding');
      } else if (screen === 'onboarding') {
        if (introIndex < introductions.length - 1) {
          setIntroIndex((previous) => previous + 1);
        } else {
          setScreen('auth');
        }
      }
    }, duration);

    return () => clearTimeout(timer);
  }, [screen, introIndex]);

  return (
    <main className="nova-screen">
      <div className="stars">
        {Array.from({ length: 65 }, (_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 61) % 100}%`,
              animationDelay: `${(i % 8) * 0.35}s`,
              animationDuration: `${2 + (i % 4)}s`,
            }}
          />
        ))}
      </div>

      <div className="nebula" />
      <div className="planet planet-one" />
      <div className="planet planet-two" />
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="orbit orbit-three" />

      <div className="energy-core">
        <div className="core-inner">
          <span className="core-symbol">✦</span>
        </div>
      </div>

      {screen === 'splash' && (
        <section className="brand screen-content">
          <div className="brand-mark">N</div>
          <h1>NOVA <span>AI</span></h1>
          <p>DREAM. CREATE. INNOVATE.</p>
          <div className="brand-line" />
        </section>
      )}

      {screen === 'welcome' && (
        <section className="welcome screen-content" key="welcome">
          <div className="welcome-icon">✦</div>
          <h1>Welcome to <span>NOVA AI</span></h1>
          <p>Your intelligent world of creation and innovation.</p>
          <div className="loading-line">
            <span />
          </div>
          <small>PREPARING YOUR EXPERIENCE</small>
        </section>
      )}

      {screen === 'onboarding' && (
        <section className="onboarding screen-content" key={introIndex}>
          <div className="onboarding-symbol">
            {introductions[introIndex].symbol}
          </div>

          <span className="step-label">
            INTRODUCTION {introductions[introIndex].number} / 03
          </span>

          <h1>{introductions[introIndex].title}</h1>
          <p>{introductions[introIndex].description}</p>

          <div className="progress-dots">
            {introductions.map((item, index) => (
              <span
                key={item.number}
                className={index === introIndex ? 'active' : ''}
              />
            ))}
          </div>

          <small>YOUR NOVA AI EXPERIENCE</small>
        </section>
      )}

      {screen === 'auth' && (
        <section className="auth-screen screen-content" key="auth">
          <div className="auth-brand">
            <div className="small-mark">N</div>
            <span>NOVA <b>AI</b></span>
          </div>

          <div className="auth-card">
            <div className="auth-symbol">✦</div>
            <h1>
              {accountMode === 'login'
                ? 'Welcome back'
                : 'Create your account'}
            </h1>
            <p>
              {accountMode === 'login'
                ? 'Sign in to enter your intelligent workspace.'
                : 'Start your journey with NOVA AI.'}
            </p>

            {accountMode === 'signup' && (
              <label>
                Full name
                <input type="text" placeholder="Your full name" />
              </label>
            )}

            <label>
              Email address
              <input type="email" placeholder="Enter your email" />
            </label>

            <label>
              Password
              <input type="password" placeholder="Enter your password" />
            </label>

            <button
              className="primary-button"
              type="button"
              onClick={() => {}}
            >
              {accountMode === 'login' ? 'Sign in' : 'Create account'}
              <span>→</span>
            </button>

            <div className="switch-mode">
              {accountMode === 'login'
                ? "Don't have an account?"
                : 'Already have an account?'}

              <button
                type="button"
                onClick={() =>
                  setAccountMode(
                    accountMode === 'login' ? 'signup' : 'login'
                  )
                }
              >
                {accountMode === 'login' ? 'Sign up' : 'Sign in'}
              </button>
            </div>
          </div>

          <small className="secure-label">
            SECURE ACCESS TO YOUR NOVA AI WORKSPACE
          </small>
        </section>
      )}

      <div className="bottom-label">THE FUTURE STARTS HERE</div>

      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        html, body {
          margin: 0;
          min-height: 100%;
          background: #050713;
        }

        body {
          font-family: Arial, sans-serif;
        }

        .nova-screen {
          position: relative;
          min-height: 100svh;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          background:
            radial-gradient(ellipse at 50% 48%, #18234b 0%, #0b1026 38%, #050713 78%);
          color: white;
        }

        .stars {
          position: absolute;
          inset: 0;
        }

        .stars span {
          position: absolute;
          width: 2px;
          height: 2px;
          border-radius: 50%;
          background: #dceaff;
          box-shadow: 0 0 8px #9ccaff;
          animation: twinkle 3s infinite ease-in-out;
        }

        .nebula {
          position: absolute;
          width: 85vw;
          height: 85vw;
          max-width: 750px;
          max-height: 750px;
          border-radius: 50%;
          background: radial-gradient(circle, #5d35c744, #1469a522 45%, transparent 70%);
          filter: blur(30px);
          animation: breathe 5s ease-in-out infinite alternate;
        }

        .planet {
          position: absolute;
          border-radius: 50%;
          filter: blur(1px);
          opacity: .65;
        }

        .planet-one {
          width: 95px;
          height: 95px;
          top: 15%;
          right: 10%;
          background: radial-gradient(circle at 30% 30%, #b6c8ff, #5362a7 42%, #11172f 75%);
          box-shadow: 0 0 45px #647dff55;
        }

        .planet-two {
          width: 45px;
          height: 45px;
          bottom: 20%;
          left: 12%;
          background: radial-gradient(circle at 30% 30%, #9ffaff, #276e9e 55%, #10172b);
          box-shadow: 0 0 30px #42caff66;
        }

        .orbit {
          position: absolute;
          width: min(78vw, 560px);
          height: min(78vw, 560px);
          border: 1px solid #8b9dff38;
          border-radius: 50%;
        }

        .orbit-one {
          animation: rotate 18s linear infinite;
        }

        .orbit-two {
          width: min(66vw, 470px);
          height: min(66vw, 470px);
          border-color: #54dfff55;
          transform: rotateX(65deg);
          animation: rotate 13s linear infinite reverse;
        }

        .orbit-three {
          width: min(90vw, 640px);
          height: min(42vw, 300px);
          border-color: #a78bfa35;
          transform: rotate(-25deg);
          animation: rotate 22s linear infinite;
        }

        .energy-core {
          position: absolute;
          width: 145px;
          height: 145px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: radial-gradient(circle, #8ceaff 0%, #586bff 18%, #743bdf55 48%, transparent 72%);
          filter: drop-shadow(0 0 35px #5b8cff);
          animation: pulse 2.5s ease-in-out infinite;
        }

        .core-inner {
          width: 68px;
          height: 68px;
          display: grid;
          place-items: center;
          border: 1px solid #c8eaffbb;
          border-radius: 50%;
          background: #17234b;
          box-shadow: 0 0 35px #56cfff99, inset 0 0 20px #758aff66;
        }

        .core-symbol {
          font-size: 34px;
          color: #dffaff;
        }

        .screen-content {
          position: relative;
          z-index: 5;
          width: 100%;
          padding: 24px;
          text-align: center;
          animation: screenReveal .8s ease both;
        }

        .brand {
          transition: opacity .5s ease;
        }

        .brand-mark {
          width: 58px;
          height: 58px;
          margin: 0 auto 18px;
          display: grid;
          place-items: center;
          border: 1px solid #9ceaff;
          border-radius: 18px;
          color: #c8f7ff;
          font-size: 36px;
          font-weight: 800;
          background: #15234a99;
          box-shadow: 0 0 30px #42caff66;
        }

        .brand h1 {
          margin: 0;
          font-size: clamp(38px, 10vw, 62px);
          letter-spacing: 9px;
          font-weight: 800;
          text-shadow: 0 0 25px #8a9fff88;
        }

        .brand h1 span,
        .welcome h1 span,
        .auth-brand b {
          color: #78dcff;
        }

        .brand p {
          margin-top: 15px;
          color: #aab9e7;
          font-size: 11px;
          letter-spacing: 5px;
        }

        .brand-line {
          width: 100px;
          height: 2px;
          margin: 25px auto;
          background: linear-gradient(90deg, transparent, #7be5ff, #a88bff, transparent);
          box-shadow: 0 0 15px #69cfff;
        }

        .welcome-icon {
          color: #85eaff;
          font-size: 42px;
          text-shadow: 0 0 25px #63dfff;
        }

        .welcome h1 {
          font-size: clamp(27px, 7vw, 42px);
          margin: 18px 0 12px;
        }

        .welcome p,
        .onboarding p {
          color: #b5c4e9;
          font-size: 14px;
          line-height: 1.8;
          max-width: 420px;
          margin: 0 auto;
        }

        .loading-line {
          width: 145px;
          height: 3px;
          margin: 35px auto 13px;
          background: #26345c;
          overflow: hidden;
          border-radius: 10px;
        }

        .loading-line span {
          display: block;
          height: 100%;
          background: #78dcff;
          animation: loading 2.5s linear forwards;
        }

        .screen-content small {
          display: block;
          color: #8295bf;
          font-size: 9px;
          letter-spacing: 3px;
          margin-top: 18px;
        }

        .onboarding-symbol {
          width: 95px;
          height: 95px;
          margin: 0 auto 30px;
          display: grid;
          place-items: center;
          border: 1px solid #78dcff99;
          border-radius: 28px;
          color: #a8efff;
          font-size: 52px;
          background: #182750bb;
          box-shadow: 0 0 45px #4b8cff55;
        }

        .step-label {
          color: #81dfff;
          font-size: 10px;
          letter-spacing: 4px;
        }

        .onboarding h1 {
          font-size: clamp(27px, 7vw, 43px);
          margin: 20px 0 14px;
        }

        .progress-dots {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-top: 38px;
        }

        .progress-dots span {
          width: 8px;
          height: 8px;
          border-radius: 10px;
          background: #465477;
          transition: all .4s ease;
        }

        .progress-dots span.active {
          width: 30px;
          background: #78dcff;
          box-shadow: 0 0 12px #78dcff;
        }

        .auth-screen {
          max-width: 460px;
          margin: auto;
          padding-top: 45px;
          padding-bottom: 45px;
        }

        .auth-brand {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          font-size: 22px;
          font-weight: 800;
          letter-spacing: 3px;
          margin-bottom: 25px;
        }

        .small-mark {
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          border: 1px solid #78dcff;
          border-radius: 12px;
          color: #bcefff;
          box-shadow: 0 0 18px #42caff55;
        }

        .auth-card {
          padding: 28px 22px;
          text-align: left;
          border: 1px solid #647dba55;
          border-radius: 22px;
          background: #101a36dd;
          box-shadow: 0 15px 55px #0008;
          backdrop-filter: blur(15px);
        }

        .auth-symbol {
          color: #78dcff;
          font-size: 30px;
          text-align: center;
        }

        .auth-card h1 {
          text-align: center;
          font-size: 26px;
          margin: 12px 0;
        }

        .auth-card > p {
          color: #aebcdd;
          text-align: center;
          font-size: 13px;
          line-height: 1.6;
          margin-bottom: 25px;
        }

        .auth-card label {
          display: block;
          color: #c6d6f4;
          font-size: 12px;
          margin-top: 16px;
        }

        .auth-card input {
          width: 100%;
          margin-top: 8px;
          padding: 14px;
          border: 1px solid #53658c88;
          border-radius: 11px;
          background: #080f23;
          color: white;
          outline: none;
          font-size: 14px;
        }

        .auth-card input:focus {
          border-color: #78dcff;
          box-shadow: 0 0 12px #78dcff33;
        }

        .primary-button {
          width: 100%;
          margin-top: 24px;
          padding: 15px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border: none;
          border-radius: 11px;
          color: #061124;
          font-size: 14px;
          font-weight: 800;
          background: linear-gradient(100deg, #78dcff, #a99aff);
        }

        .primary-button span {
          font-size: 20px;
        }

        .switch-mode {
          color: #aebcdd;
          text-align: center;
          font-size: 12px;
          margin-top: 22px;
        }

        .switch-mode button {
          border: none;
          background: transparent;
          color: #78dcff;
          font-weight: 700;
          margin-left: 5px;
        }

        .secure-label {
          margin-top: 25px;
        }

        .bottom-label {
          position: absolute;
          z-index: 6;
          bottom: 22px;
          color: #8394bd;
          font-size: 9px;
          letter-spacing: 4px;
          text-align: center;
          width: 100%;
        }

        @keyframes twinkle {
          0%, 100% { opacity: .25; transform: scale(.7); }
          50% { opacity: 1; transform: scale(1.5); }
        }

        @keyframes breathe {
          from { transform: scale(.85); opacity: .55; }
          to { transform: scale(1.15); opacity: 1; }
        }

        @keyframes rotate {
          to { rotate: 360deg; }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(.9); opacity: .75; }
          50% { transform: scale(1.12); opacity: 1; }
        }

        @keyframes screenReveal {
          from { opacity: 0; transform: translateY(20px) scale(.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes loading {
          from { width: 0; }
          to { width: 100%; }
        }

        @media (max-width: 380px) {
          .auth-card {
            padding: 22px 16px;
          }

          .onboarding-symbol {
            width: 78px;
            height: 78px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>
    </main>
  );
}
