
'use client';

import React from 'react';
import {
  X,
  Music,
  Film,
  Code2,
  BookOpen,
  ChevronRight,
  Sparkles,
  Clock3,
  FolderOpen,
  Crown,
} from 'lucide-react';

type CreativeStudioProps = {
  onClose: () => void;
  onSelect: (name: string) => void;
};

export default function CreativeStudio({
  onClose,
  onSelect,
}: CreativeStudioProps) {
  const studios = [
    {
      name: 'Music Studio',
      description: 'Create music, sounds and voiceovers.',
      icon: Music,
      tag: 'AUDIO',
    },
    {
      name: 'Movie Studio',
      description: 'Create videos, films and animations.',
      icon: Film,
      tag: 'VIDEO',
    },
    {
      name: 'Development Centre',
      description: 'Build apps, websites and software.',
      icon: Code2,
      tag: 'BUILD',
    },
    {
      name: 'Author Centre',
      description: 'Write books, articles and documents.',
      icon: BookOpen,
      tag: 'WRITE',
    },
  ];

  return (
    <aside className="creative-panel">
      <div className="creative-header">
        <div className="heading">
          <div className="heading-icon">
            <Sparkles size={20} />
          </div>
          <div>
            <h2>Creative Studios</h2>
            <p>Your ideas start here.</p>
          </div>
        </div>

        <button
          className="close-btn"
          onClick={onClose}
          aria-label="Close Creative Studios"
        >
          <X size={21} />
        </button>
      </div>

      <div className="studio-intro">
        <span className="intro-label">NOVA CREATIVE ECOSYSTEM</span>
        <h3>What would you like to create?</h3>
        <p>
          Choose a creative workspace and turn your ideas into reality.
        </p>
      </div>

      <div className="studio-list">
        {studios.map((studio) => {
          const Icon = studio.icon;

          return (
            <button
              key={studio.name}
              className="studio-card"
              onClick={() => onSelect(studio.name)}
            >
              <div className="studio-icon">
                <Icon size={25} />
              </div>

              <div className="studio-info">
                <span className="studio-tag">{studio.tag}</span>
                <strong>{studio.name}</strong>
                <span className="studio-description">
                  {studio.description}
                </span>
              </div>

              <ChevronRight
                size={19}
                className="studio-arrow"
              />
            </button>
          );
        })}
      </div>

      <div className="studio-extra">
        <div className="extra-item">
          <Clock3 size={17} />
          <span>Studio History</span>
          <ChevronRight size={15} />
        </div>

        <div className="extra-item">
          <FolderOpen size={17} />
          <span>Finished Projects</span>
          <ChevronRight size={15} />
        </div>

        <div className="extra-item">
          <Crown size={17} />
          <span>NOVA Creative Plans</span>
          <ChevronRight size={15} />
        </div>
      </div>

      <div className="creative-footer">
        <Sparkles size={15} />
        <span>Powered by the NOVA AI ecosystem</span>
      </div>

      <style jsx>{`
        .creative-panel {
          position: fixed;
          top: 0;
          right: 0;
          width: 430px;
          max-width: 94vw;
          height: 100dvh;
          z-index: 60;
          overflow-y: auto;
          padding: 23px 21px;
          color: #f8fafc;
          background:
            radial-gradient(
              circle at 100% 0%,
              rgba(37, 99, 235, 0.17),
              transparent 38%
            ),
            #0b1120;
          border-left: 1px solid rgba(96, 165, 250, 0.25);
          box-shadow: -20px 0 65px rgba(0, 0, 0, 0.45);
          animation: slideIn 0.25s ease-out;
        }

        @keyframes slideIn {
          from {
            transform: translateX(35px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        .creative-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .heading {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .heading-icon,
        .studio-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: #60a5fa;
          background: rgba(59, 130, 246, 0.13);
          border: 1px solid rgba(96, 165, 250, 0.2);
        }

        .heading-icon {
          width: 43px;
          height: 43px;
          border-radius: 14px;
        }

        .heading h2 {
          font-size: 18px;
          font-weight: 700;
        }

        .heading p {
          margin-top: 4px;
          color: #94a3b8;
          font-size: 12px;
        }

        .close-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          color: #cbd5e1;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 11px;
          cursor: pointer;
        }

        .studio-intro {
          margin: 34px 0 23px;
        }

        .intro-label {
          color: #60a5fa;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .studio-intro h3 {
          margin-top: 10px;
          font-size: 23px;
          line-height: 1.3;
          font-weight: 700;
        }

        .studio-intro p {
          margin-top: 9px;
          color: #94a3b8;
          font-size: 13px;
          line-height: 1.6;
        }

        .studio-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .studio-card {
          display: flex;
          align-items: center;
          gap: 14px;
          width: 100%;
          min-height: 94px;
          padding: 15px;
          color: #f8fafc;
          background: linear-gradient(
            110deg,
            rgba(30, 41, 75, 0.85),
            rgba(15, 23, 42, 0.95)
          );
          border: 1px solid rgba(148, 163, 184, 0.14);
          border-radius: 17px;
          text-align: left;
          cursor: pointer;
          transition: 0.2s ease;
        }

        .studio-card:hover {
          transform: translateY(-2px);
          border-color: rgba(56, 189, 248, 0.65);
          background: rgba(30, 58, 100, 0.65);
        }

        .studio-icon {
          width: 49px;
          height: 49px;
          border-radius: 14px;
        }

        .studio-info {
          display: flex;
          flex: 1;
          min-width: 0;
          flex-direction: column;
          gap: 5px;
        }

        .studio-tag {
          color: #60a5fa;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1.4px;
        }

        .studio-info strong {
          font-size: 14px;
          font-weight: 650;
        }

        .studio-description {
          color: #94a3b8;
          font-size: 11px;
          line-height: 1.4;
        }

        .studio-arrow {
          color: #64748b;
          flex-shrink: 0;
        }

        .studio-extra {
          display: flex;
          flex-direction: column;
          gap: 3px;
          margin-top: 27px;
          padding-top: 18px;
          border-top: 1px solid rgba(255,255,255,0.08);
        }

        .extra-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 5px;
          color: #cbd5e1;
          font-size: 12px;
        }

        .extra-item span {
          flex: 1;
        }

        .extra-item svg:last-child {
          color: #64748b;
        }

        .creative-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          margin-top: 25px;
          padding: 15px 0 5px;
          color: #64748b;
          font-size: 10px;
        }

        @media (max-width: 380px) {
          .creative-panel {
            padding: 18px 15px;
          }

          .studio-intro h3 {
            font-size: 20px;
          }
        }
      `}</style>
    </aside>
  );
}
