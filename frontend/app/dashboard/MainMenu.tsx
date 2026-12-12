
'use client';

import React from 'react';
import {
  X, Image, Library, SlidersHorizontal, Folder,
  Radio, Compass, History, User, Settings,
  Crown, ChevronRight
} from 'lucide-react';

type MainMenuProps = {
  onClose: () => void;
  onSelect: (name: string) => void;
};

export default function MainMenu({
  onClose,
  onSelect,
}: MainMenuProps) {
  const menuItems = [
    { label: 'Images', icon: Image },
    { label: 'Library', icon: Library, badge: 'Plans' },
    { label: 'Customize', icon: SlidersHorizontal },
    { label: 'Projects', icon: Folder },
    { label: 'Remote', icon: Radio },
    { label: 'Explore', icon: Compass },
    { label: 'Chat history', icon: History },
  ];

  return (
    <aside className="nova-main-menu">
      <div className="menu-header">
        <div className="brand">
          <span className="brand-star">✦</span>
          <span>NOVA AI</span>
        </div>

        <button
          className="icon-btn"
          onClick={onClose}
          aria-label="Close menu"
        >
          <X size={22} />
        </button>
      </div>

      <nav className="menu-navigation">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              className="menu-item"
              onClick={() => onSelect(item.label)}
            >
              <Icon size={19} />

              <span className="item-label">
                {item.label}
              </span>

              {item.badge && (
                <span className="menu-badge">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="menu-footer">
        <button
          className="upgrade-card"
          onClick={() => onSelect('NOVA Pro')}
        >
          <Crown size={19} />

          <div className="upgrade-text">
            <strong>Upgrade to NOVA Pro</strong>
            <span>Unlock all Creative Studios</span>
          </div>

          <ChevronRight size={17} />
        </button>

        <div className="profile-row">
          <div className="avatar">
            <User size={18} />
          </div>

          <div className="profile-meta">
            <strong>Workspace Member</strong>
            <span>Free Plan</span>
          </div>

          <button
            className="icon-btn"
            onClick={() => onSelect('Settings')}
            aria-label="Settings"
          >
            <Settings size={19} />
          </button>
        </div>
      </div>

      <style jsx>{`
        .nova-main-menu {
          position: fixed;
          inset: 0 auto 0 0;
          width: 290px;
          max-width: 84vw;
          z-index: 50;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 16px;
          color: #f8fafc;
          background: #0b1120;
          border-right: 1px solid rgba(255,255,255,0.1);
        }

        .menu-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 22px;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 16px;
          font-weight: 700;
          letter-spacing: 1.4px;
        }

        .brand-star {
          color: #60a5fa;
          font-size: 20px;
        }

        .icon-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 8px;
          border: none;
          border-radius: 10px;
          color: #e2e8f0;
          background: transparent;
          cursor: pointer;
        }

        .icon-btn:hover,
        .menu-item:hover {
          background: rgba(255,255,255,0.08);
        }

        .menu-navigation {
          display: flex;
          flex-direction: column;
          gap: 5px;
          flex: 1;
        }

        .menu-item {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 12px;
          border: none;
          border-radius: 12px;
          color: #e2e8f0;
          background: transparent;
          font-size: 14px;
          text-align: left;
          cursor: pointer;
        }

        .item-label {
          flex: 1;
        }

        .menu-badge {
          padding: 3px 9px;
          border-radius: 999px;
          color: #93c5fd;
          background: rgba(96,165,250,0.18);
          font-size: 11px;
        }

        .menu-footer {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding-top: 16px;
          border-top: 1px solid rgba(255,255,255,0.08);
        }

        .upgrade-card {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          padding: 12px;
          border: 1px solid rgba(167,139,250,0.3);
          border-radius: 14px;
          color: #f8fafc;
          background: linear-gradient(
            135deg,
            rgba(59,130,246,0.18),
            rgba(124,58,237,0.22)
          );
          text-align: left;
          cursor: pointer;
        }

        .upgrade-text {
          display: flex;
          flex: 1;
          flex-direction: column;
          gap: 4px;
          font-size: 12px;
        }

        .upgrade-text span,
        .profile-meta span {
          color: #94a3b8;
          font-size: 11px;
        }

        .profile-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .avatar {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          color: #e2e8f0;
          background: rgba(255,255,255,0.1);
        }

        .profile-meta {
          display: flex;
          flex: 1;
          flex-direction: column;
          gap: 3px;
          font-size: 13px;
        }
      `}</style>
    </aside>
  );
}
