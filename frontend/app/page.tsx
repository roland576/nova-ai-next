
'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFinished(true), 3200);
    return () => clearTimeout(timer);
  }, []);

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

      <div className={`brand ${finished ? 'brand-out' : ''}`}>
        <div className="brand-mark">N</div>
        <h1>NOVA <span>AI</span></h1>
        <p>DREAM. CREATE. INNOVATE.</p>
        <div className="brand-line" />
      </div>

      <div className={`welcome ${finished ? 'welcome-in' : ''}`}>
        <div className="welcome-icon">✦</div>
        <h1>Welcome to <span>NOVA AI</span></h1>
        <p>Your intelligent world of creation and innovation.</p>
      </div>

      <div className="bottom-label">THE FUTURE STARTS HERE</div>

      <style jsx global>{`
        * { box-sizing: border-box; }

        html, body {
          margin: 0;
          min-height: 100%;
          background: #050713;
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
          font-family: Arial, sans-serif;
        }

        .stars { position: absolute; inset: 0; }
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
          box-shadow: 0 0 20px #536aff18;
        }

        .orbit-one { animation: rotate 18s linear infinite; }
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

        .core-symbol { font-size: 34px; color: #dffaff; }

        .brand, .welcome {
          position: absolute;
          z-index: 5;
          text-align: center;
          width: 100%;
          padding: 20px;
        }

        .brand {
          animation: reveal 1.2s ease both;
          transition: opacity .65s ease, transform .65s ease;
        }

        .brand-out {
          opacity: 0;
          transform: scale(1.15);
          pointer-events: none;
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

        .brand h1 span, .welcome h1 span {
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

        .welcome {
          opacity: 0;
          transform: translateY(20px);
          pointer-events: none;
          transition: opacity .8s ease, transform .8s ease;
        }

        .welcome-in {
          opacity: 1;
          transform: translateY(0);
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

        .welcome p {
          color: #b5c4e9;
          font-size: 14px;
          line-height: 1.7;
        }

        .bottom-label {
          position: absolute;
          bottom: 30px;
          color: #8394bd;
          font-size: 9px;
          letter-spacing: 4px;
        }

        @keyframes twinkle {
          0%, 100% { opacity: .25; transform: scale(.7); }
          50% { opacity: 1; transform: scale(1.5); }
        }

        @keyframes breathe {
          from { transform: scale(.85); opacity: .55; }
          to { transform: scale(1.15); opacity: 1; }
        }

        @keyframes rotate { to { rotate: 360deg; } }

        @keyframes pulse {
          0%, 100% { transform: scale(.9); opacity: .75; }
          50% { transform: scale(1.12); opacity: 1; }
        }

        @keyframes reveal {
          from { opacity: 0; transform: translateY(20px) scale(.94); }
          to { opacity: 1; transform: translateY(0) scale(1); }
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
