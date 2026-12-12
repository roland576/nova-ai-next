
'use client';

import React, { useState } from 'react';
import {
  Menu, X, Plus, Mic, AudioLines, Sparkles, PenSquare,
  MoreVertical, Image, Library, SlidersHorizontal, Folder,
  Radio, Compass, History, User, Settings, Music, Film,
  Code2, BookOpen, CreditCard, CheckCircle2, Share2,
  Pin, Lock, FolderPlus, FileUp, Search, Smartphone,
  Archive, Trash2, ArrowUp, Crown, ChevronRight
} from 'lucide-react';

type Panel = 'menu' | 'studios' | 'options' | null;

export default function NovaDashboard() {
  const [panel, setPanel] = useState<Panel>(null);
  const [promptText, setPromptText] = useState('');
  const [notice, setNotice] = useState('');

  const openPanel = (name: Panel) => {
    setPanel(current => current === name ? null : name);
  };

  const showNotice = (message: string) => {
    setNotice(message);
    setPanel(null);
    window.setTimeout(() => setNotice(''), 2600);
  };

  const menuItems = [
    { label: 'Images', icon: Image },
    { label: 'Library', icon: Library, badge: 'Plans' },
    { label: 'Customize', icon: SlidersHorizontal },
    { label: 'Projects', icon: Folder },
    { label: 'Remote', icon: Radio },
    { label: 'Explore', icon: Compass },
    { label: 'Chat history', icon: History },
  ];

  const studioItems = [
    { label: 'Music studio', icon: Music },
    { label: 'Movie studio', icon: Film },
    { label: 'Development centre', icon: Code2 },
    { label: 'Author centre', icon: BookOpen },
  ];

  const optionItems = [
    { label: 'Share', icon: Share2 },
    { label: 'Pin', icon: Pin },
    { label: 'Lock chat', icon: Lock },
    { label: 'Add to project', icon: FolderPlus },
    { label: 'Uploaded files', icon: FileUp },
    { label: 'Find in chat', icon: Search },
    { label: 'Add to home', icon: Smartphone },
    { label: 'Archive', icon: Archive },
  ];

  const sendPrompt = () => {
    if (!promptText.trim()) return;
    showNotice('NOVA AI connection will be added in the AI integration stage.');
    setPromptText('');
  };

  return (
    <main className="nova">
      <div className="space-bg" />
      <div className="glow glow-blue" />
      <div className="glow glow-purple" />
      <div className="stars">✦　 ·　 ✧　　·　 ✦　　·　 ✧</div>

      <header className="topbar">
        <button className="icon-btn" onClick={() => openPanel('menu')} aria-label="Open menu">
          <Menu size={24} />
        </button>

        <div className="brand">
          <span className="brand-star">✦</span>
          <span>NOVA AI</span>
        </div>

        <div className="top-actions">
          <button
            className="icon-btn"
            onClick={() => {
              setPromptText('');
              setPanel(null);
              showNotice('New chat started.');
            }}
            aria-label="New chat"
          >
            <PenSquare size={21} />
          </button>
          <button className="icon-btn" onClick={() => openPanel('options')} aria-label="Chat options">
            <MoreVertical size={23} />
          </button>
        </div>
      </header>

      <section className="workspace">
        <button className="creative-trigger" onClick={() => openPanel('studios')}>
          <Sparkles size={19} />
          <span>Creative Studios</span>
          <span className="arrow">→</span>
        </button>

        <div className="hero">
          <div className="nova-orb">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="orb-core">✦</div>
          </div>

          <h1>
            What is in your
            <br />
            mind <span>we solve it.</span>
          </h1>

          <p>Your ideas. Your vision. One intelligent workspace.</p>

          <div className="hero-actions">
            <button className="create-button" onClick={() => openPanel('studios')}>
              <Sparkles size={19} />
              Create something
            </button>
            <button className="projects-button" onClick={() => showNotice('Your projects will appear here.')}>
              <Folder size={18} />
              My projects
            </button>
          </div>
        </div>
      </section>

      <footer className="composer-area">
        <div className="composer">
          <button className="composer-action plus-action" onClick={() => showNotice('File attachments will be connected later.')} aria-label="Add attachment">
            <Plus size={23} />
          </button>

          <input
            value={promptText}
            onChange={event => setPromptText(event.target.value)}
            onKeyDown={event => {
              if (event.key === 'Enter') sendPrompt();
            }}
            placeholder="Ask Nova AI..."
            aria-label="Ask Nova AI"
          />

          {promptText.trim() ? (
            <button className="send-action" onClick={sendPrompt} aria-label="Send message">
              <ArrowUp size={21} />
            </button>
          ) : (
            <>
              <button className="composer-action" onClick={() => showNotice('Voice input will be connected later.')} aria-label="Microphone">
                <Mic size={21} />
              </button>
              <button className="composer-action voice-action" onClick={() => showNotice('Voice mode will be connected later.')} aria-label="Audio mode">
                <AudioLines size={22} />
              </button>
            </>
          )}
        </div>
        <p className="disclaimer">ⓘ　NOVA AI can make mistakes. Verify important information.</p>
      </footer>

      {notice && <div className="notice">{notice}</div>}

      {panel && (
        <div className="overlay" onClick={() => setPanel(null)}>
          {panel === 'menu' && (
            <aside className="drawer left-drawer" onClick={event => event.stopPropagation()}>
              <div className="drawer-header">
                <div className="drawer-brand"><span>✦</span> NOVA AI</div>
                <button className="close-btn" onClick={() => setPanel(null)} aria-label="Close menu">
                  <X size={22} />
                </button>
              </div>

              <div className="drawer-search">
                <Search size={18} />
                <span>Search NOVA AI</span>
              </div>

              <nav className="navigation">
                {menuItems.map(item => {
                  const Icon = item.icon;
                  return (
                    <button className="nav-item" key={item.label} onClick={() => showNotice(`${item.label} section selected.`)}>
                      <Icon size={20} />
                      <span>{item.label}</span>
                      {item.badge && <small>{item.badge}</small>}
                    </button>
                  );
                })}
              </nav>

              <div className="drawer-separator" />

              <div className="navigation bottom-navigation">
                <button className="nav-item" onClick={() => showNotice('New chat started.')}>
                  <Plus size={20} /><span>New chat</span>
                </button>
                <button className="nav-item" onClick={() => showNotice('User account selected.')}>
                  <User size={20} /><span>User Account</span>
                </button>
                <button className="nav-item" onClick={() => showNotice('Settings selected.')}>
                  <Settings size={20} /><span>Settings</span>
                </button>
              </div>

              <div className="account-card">
                <div className="avatar">N</div>
                <div className="account-details">
                  <strong>NOVA User</strong>
                  <small>Personal workspace</small>
                </div>
                <ChevronRight size={18} />
              </div>
            </aside>
          )}

          {panel === 'studios' && (
            <section className="drawer studio-panel" onClick={event => event.stopPropagation()}>
              <div className="drawer-header">
                <div>
                  <div className="eyebrow">✦　CREATE WITH NOVA</div>
                  <h2>Creative Studios</h2>
                </div>
                <button className="close-btn" onClick={() => setPanel(null)} aria-label="Close studios">
                  <X size={22} />
                </button>
              </div>

              <p className="panel-description">Turn your ideas into something extraordinary.</p>

              <div className="studio-grid">
                {studioItems.map(item => {
                  const Icon = item.icon;
                  return (
                    <button className="studio-card" key={item.label} onClick={() => showNotice(`${item.label} selected. Its workspace will be developed next.`)}>
                      <div className="studio-icon"><Icon size={25} /></div>
                      <span>{item.label}</span>
                      <ChevronRight className="studio-arrow" size={18} />
                    </button>
                  );
                })}
              </div>

              <div className="drawer-separator" />

              <div className="navigation studio-links">
                <button className="nav-item" onClick={() => showNotice('Plans section selected.')}>
                  <Crown size={20} /><span>Plans</span><ChevronRight size={17} />
                </button>
                <button className="nav-item" onClick={() => showNotice('Studio history selected.')}>
                  <History size={20} /><span>History</span><ChevronRight size={17} />
                </button>
                <button className="nav-item" onClick={() => showNotice('Finished projects selected.')}>
                  <CheckCircle2 size={20} /><span>Finished projects</span><ChevronRight size={17} />
                </button>
              </div>
            </section>
          )}

          {panel === 'options' && (
            <section className="drawer options-panel" onClick={event => event.stopPropagation()}>
              <div className="drawer-header">
                <div>
                  <div className="eyebrow">CHAT CONTROLS</div>
                  <h2>Options</h2>
                </div>
                <button className="close-btn" onClick={() => setPanel(null)} aria-label="Close options">
                  <X size={22} />
                </button>
              </div>

              <div className="navigation option-list">
                {optionItems.map(item => {
                  const Icon = item.icon;
                  return (
                    <button className="nav-item" key={item.label} onClick={() => showNotice(`${item.label} action will be connected later.`)}>
                      <Icon size={20} /><span>{item.label}</span>
                    </button>
                  );
                })}
                <div className="drawer-separator" />
                <button className="nav-item delete-item" onClick={() => showNotice('Delete requires confirmation and will be implemented safely.')}>
                  <Trash2 size={20} /><span>Delete</span>
                </button>
              </div>
            </section>
          )}
        </div>
      )}

      <style jsx global>{`
        * { box-sizing: border-box; }

        html, body {
          margin: 0;
          min-height: 100%;
          background: #070d1b;
          color: #f8fbff;
          font-family: Arial, Helvetica, sans-serif;
        }

        button { font: inherit; cursor: pointer; }

        .nova {
          min-height: 100dvh;
          position: relative;
          isolation: isolate;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          background:
            radial-gradient(ellipse at 50% 48%, rgba(0, 92, 202, .2), transparent 44%),
            linear-gradient(145deg, #071021, #0b1530 55%, #080d1d);
        }

        .space-bg {
          position: absolute;
          inset: 0;
          z-index: -3;
          opacity: .5;
          background-image:
            radial-gradient(1px 1px at 12% 18%, white 99%, transparent),
            radial-gradient(2px 2px at 72% 13%, #58dfff 99%, transparent),
            radial-gradient(1px 1px at 83% 70%, white 99%, transparent),
            radial-gradient(2px 2px at 25% 77%, #80baff 99%, transparent),
            radial-gradient(1px 1px at 54% 31%, white 99%, transparent),
            radial-gradient(1px 1px at 92% 44%, white 99%, transparent);
          background-size: 190px 190px, 260px 260px, 230px 230px, 300px 300px, 170px 170px, 240px 240px;
        }

        .glow {
          position: absolute;
          z-index: -2;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          filter: blur(110px);
          pointer-events: none;
          opacity: .3;
        }

        .glow-blue { background: #007bff; top: 25%; left: 20%; }
        .glow-purple { background: #7438ff; right: 10%; bottom: 10%; opacity: .2; }

        .stars {
          position: absolute;
          top: 23%;
          left: 5%;
          width: 90%;
          color: rgba(84, 194, 255, .3);
          font-size: 23px;
          letter-spacing: 14px;
          pointer-events: none;
          z-index: -1;
        }

        .topbar {
          min-height: 72px;
          padding: 0 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(85, 178, 255, .15);
          background: rgba(5, 13, 30, .72);
          backdrop-filter: blur(20px);
          position: relative;
          z-index: 2;
        }

        .icon-btn, .close-btn {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          color: #e0edff;
          background: transparent;
          border: 0;
          border-radius: 12px;
        }

        .icon-btn:hover, .close-btn:hover { background: rgba(255,255,255,.09); }

        .brand {
          display: flex;
          align-items: center;
          gap: 9px;
          font-weight: 800;
          letter-spacing: 2px;
          font-size: 19px;
          text-shadow: 0 0 20px rgba(44, 180, 255, .55);
        }

        .brand-star {
          color: #43dfff;
          font-size: 31px;
          filter: drop-shadow(0 0 10px #00aaff);
        }

        .top-actions { display: flex; gap: 4px; }

        .workspace {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 27px 20px 145px;
          position: relative;
          z-index: 1;
        }

        .creative-trigger {
          align-self: flex-start;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 11px 16px;
          color: #e9f7ff;
          border: 1px solid rgba(52, 211, 255, .55);
          border-radius: 30px;
          background: linear-gradient(110deg, rgba(0, 195, 255, .2), rgba(101, 48, 255, .22));
          box-shadow: 0 0 22px rgba(0, 157, 255, .14), inset 0 0 15px rgba(90, 116, 255, .1);
          font-size: 13px;
        }

        .creative-trigger svg { color: #5ce9ff; }
        .creative-trigger .arrow { color: #9aeaff; font-size: 18px; }

        .hero {
          width: 100%;
          max-width: 650px;
          margin: auto 0;
          text-align: center;
          padding: 35px 0;
        }

        .nova-orb {
          width: 155px;
          height: 155px;
          margin: 0 auto 30px;
          position: relative;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0, 161, 255, .22), transparent 70%);
        }

        .orbit {
          position: absolute;
          inset: 4px;
          border: 1px solid rgba(49, 192, 255, .45);
          border-radius: 50%;
          box-shadow: 0 0 22px rgba(0, 153, 255, .2);
        }

        .orbit-two { inset: 17px; transform: rotate(45deg); border-color: rgba(93, 124, 255, .55); }
        .orbit-three { inset: -7px; transform: rotate(-35deg) scaleX(1.4); border-color: rgba(0, 187, 255, .25); }

        .orb-core {
          width: 75px;
          height: 75px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          font-size: 53px;
          color: #d9fbff;
          background: radial-gradient(circle, #117fcb, #102a63 72%);
          border: 2px solid #76eaff;
          box-shadow: 0 0 25px #008cff, 0 0 65px rgba(0, 119, 255, .6), inset 0 0 22px rgba(118, 236, 255, .45);
          text-shadow: 0 0 15px white;
        }

        .hero h1 {
          font-size: clamp(30px, 7vw, 53px);
          line-height: 1.18;
          letter-spacing: -1.5px;
          margin: 0;
          font-weight: 750;
          color: #f7faff;
          text-shadow: 0 2px 24px rgba(20, 120, 255, .17);
        }

        .hero h1 span {
          color: #43d9ff;
          text-shadow: 0 0 24px rgba(0, 177, 255, .35);
        }

        .hero p {
          margin: 18px 0 0;
          color: #b2c7e9;
          font-size: 14px;
          line-height: 1.6;
        }

        .hero-actions {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 30px;
        }

        .create-button, .projects-button {
          min-height: 47px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 0 18px;
          border-radius: 30px;
          font-size: 13px;
          color: white;
        }

        .create-button {
          border: 1px solid rgba(78, 213, 255, .7);
          background: linear-gradient(105deg, #00bfe9, #315bff 65%, #8c3dff);
          box-shadow: 0 0 25px rgba(0, 149, 255, .25);
        }

        .projects-button {
          background: rgba(10, 24, 50, .65);
          border: 1px solid #087ce5;
        }

        .composer-area {
          position: fixed;
          z-index: 3;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 15px 17px max(16px, env(safe-area-inset-bottom));
          background: linear-gradient(transparent, rgba(5, 12, 28, .97) 30%);
        }

        .composer {
          max-width: 850px;
          min-height: 61px;
          margin: auto;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 7px 9px;
          border: 1px solid rgba(0, 188, 255, .75);
          border-radius: 24px;
          background: rgba(14, 31, 62, .88);
          box-shadow: 0 0 22px rgba(0, 137, 255, .13), inset 0 0 15px rgba(75, 130, 255, .08);
          backdrop-filter: blur(20px);
        }

        .composer input {
          flex: 1;
          min-width: 0;
          color: white;
          outline: none;
          border: 0;
          background: transparent;
          font-size: 14px;
        }

        .composer input::placeholder { color: #9eb5d8; }

        .composer-action, .send-action {
          width: 39px;
          height: 39px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border: 0;
          border-radius: 50%;
          color: #c6ddff;
          background: rgba(4, 14, 36, .65);
        }

        .plus-action { color: #e5f6ff; }
        .voice-action { color: #66e2ff; }

        .send-action {
          background: linear-gradient(135deg, #00bce9, #245aff);
          color: white;
          border-radius: 13px;
        }

        .disclaimer {
          text-align: center;
          margin: 11px 0 0;
          color: #8299bd;
          font-size: 10px;
        }

        .overlay {
          position: fixed;
          inset: 0;
          z-index: 10;
          display: flex;
          background: rgba(2, 6, 20, .66);
          backdrop-filter: blur(5px);
        }

        .drawer {
          background: linear-gradient(155deg, rgba(13, 27, 56, .98), rgba(8, 16, 36, .99));
          border: 1px solid rgba(72, 173, 255, .28);
          box-shadow: 0 15px 55px rgba(0,0,0,.5), 0 0 28px rgba(0, 130, 255, .09);
          color: #edf6ff;
          overflow-y: auto;
          animation: enter .22s ease-out;
        }

        .left-drawer {
          width: min(86vw, 330px);
          height: 100%;
          padding: 19px 17px;
          border-radius: 0 22px 22px 0;
        }

        .drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 20px;
        }

        .drawer-brand {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 17px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .drawer-brand span { color: #48dfff; font-size: 25px; }

        .drawer-search {
          min-height: 43px;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0 13px;
          margin-bottom: 16px;
          color: #9cb2d2;
          background: rgba(35, 62, 105, .35);
          border: 1px solid rgba(115, 166, 255, .17);
          border-radius: 25px;
          font-size: 13px;
        }

        .navigation { display: flex; flex-direction: column; gap: 4px; }

        .nav-item {
          min-height: 43px;
          width: 100%;
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 0 10px;
          color: #dceaff;
          background: transparent;
          border: 0;
          border-radius: 11px;
          text-align: left;
          font-size: 13px;
        }

        .nav-item:hover { background: rgba(65, 153, 255, .13); }
        .nav-item svg { color: #a9c7ec; flex-shrink: 0; }
        .nav-item span { flex: 1; }

        .nav-item small {
          padding: 5px 10px;
          border-radius: 20px;
          color: #e5f9ff;
          background: linear-gradient(100deg, #087fdc, #3659e9);
          font-size: 10px;
        }

        .drawer-separator {
          height: 1px;
          background: rgba(130, 172, 230, .2);
          margin: 16px 3px;
        }

        .bottom-navigation { gap: 5px; }

        .account-card {
          display: flex;
          align-items: center;
          gap: 11px;
          margin-top: 20px;
          padding: 12px;
          border: 1px solid rgba(111, 160, 255, .2);
          border-radius: 14px;
          background: rgba(45, 76, 145, .2);
        }

        .avatar {
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          color: white;
          font-size: 18px;
          font-weight: 800;
          background: linear-gradient(135deg, #008fff, #4939df);
          box-shadow: 0 0 16px rgba(0, 125, 255, .35);
        }

        .account-details { flex: 1; }
        .account-details strong, .account-details small { display: block; }
        .account-details strong { font-size: 12px; }
        .account-details small { color: #91a9cd; font-size: 10px; margin-top: 4px; }

        .studio-panel {
          width: min(94vw, 440px);
          max-height: 88dvh;
          margin: auto;
          padding: 22px;
          border-radius: 22px;
          animation-name: popIn;
        }

        .options-panel {
          width: min(88vw, 340px);
          height: fit-content;
          max-height: 86dvh;
          margin: 76px 16px auto auto;
          padding: 20px;
          border-radius: 19px;
          animation-name: popIn;
        }

        .eyebrow {
          color: #51dcff;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.7px;
          margin-bottom: 8px;
        }

        .drawer h2 {
          margin: 0;
          font-size: 24px;
          letter-spacing: -.6px;
        }

        .panel-description {
          color: #9fb5d3;
          font-size: 12px;
          line-height: 1.6;
          margin: 12px 0 19px;
        }

        .studio-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 11px;
        }

        .studio-card {
          position: relative;
          min-height: 120px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          padding: 13px;
          color: #eaf7ff;
          background: linear-gradient(145deg, rgba(20, 79, 145, .43), rgba(42, 34, 105, .38));
          border: 1px solid rgba(76, 177, 255, .3);
          border-radius: 15px;
          text-align: left;
          font-size: 12px;
        }

        .studio-card:hover {
          border-color: #53dfff;
          box-shadow: 0 0 18px rgba(0, 164, 255, .15);
        }

        .studio-icon {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          color: #51dcff;
          border-radius: 12px;
          background: rgba(0, 159, 255, .17);
        }

        .studio-arrow {
          position: absolute;
          right: 11px;
          bottom: 12px;
          color: #74cfff;
        }

        .studio-links .nav-item span { flex: 1; }

        .option-list { gap: 3px; }
        .delete-item, .delete-item svg { color: #ff7189 !important; }

        .notice {
          position: fixed;
          z-index: 30;
          left: 50%;
          bottom: 112px;
          transform: translateX(-50%);
          width: max-content;
          max-width: 90vw;
          padding: 12px 17px;
          border: 1px solid rgba(68, 204, 255, .35);
          border-radius: 13px;
          background: #142b4b;
          color: #eaf8ff;
          text-align: center;
          font-size: 12px;
          box-shadow: 0 8px 30px rgba(0,0,0,.4);
        }

        @keyframes enter {
          from { opacity: 0; transform: translateX(-18px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes popIn {
          from { opacity: 0; transform: scale(.96); }
          to { opacity: 1; transform: scale(1); }
        }

        @media (min-width: 750px) {
          .workspace { padding-top: 30px; }
          .creative-trigger { align-self: center; max-width: 850px; width: 100%; }
          .hero { padding: 10px 0; }
        }

        @media (max-width: 420px) {
          .topbar { min-height: 63px; padding: 0 11px; }
          .brand { font-size: 16px; }
          .brand-star { font-size: 26px; }
          .workspace { padding-left: 13px; padding-right: 13px; }
          .nova-orb { width: 125px; height: 125px; }
          .orb-core { width: 64px; height: 64px; font-size: 43px; }
          .hero h1 { font-size: clamp(29px, 8vw, 37px); }
          .hero p { font-size: 12px; }
          .create-button, .projects-button { min-height: 43px; padding: 0 13px; font-size: 11px; }
          .composer-area { padding-left: 10px; padding-right: 10px; }
          .composer { min-height: 56px; gap: 5px; }
          .composer-action, .send-action { width: 34px; height: 34px; }
          .composer input { font-size: 13px; }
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
