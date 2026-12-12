
'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Menu, X, Plus, Mic, AudioLines, Sparkles, PenSquare,
  MoreVertical, Image, Library, SlidersHorizontal, Folder,
  Radio, Compass, History, User, Settings, Music, Film,
  Code2, BookOpen, CheckCircle2, Share2, Pin, Lock,
  FolderPlus, FileUp, Search, Smartphone, Archive, Trash2,
  ArrowUp, Crown, ChevronRight, Volume2, VolumeX, Square
} from 'lucide-react';
import MainMenu from './components/MainMenu';
type Panel = 'menu' | 'studios' | 'options' | null;

type SpeechRecognitionResultEvent = {
  resultIndex: number;
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
};

type BrowserSpeechRecognition = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};

type SpeechWindow = Window & {
  SpeechRecognition?: new () => BrowserSpeechRecognition;
  webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
};

export default function NovaDashboard() {
  const [panel, setPanel] = useState<Panel>(null);
  const [promptText, setPromptText] = useState('');
  const [notice, setNotice] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lastResponse, setLastResponse] = useState('');
  const [voiceMode, setVoiceMode] = useState(false);

  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const noticeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();

      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }

      if (noticeTimerRef.current) {
        clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  const showNotice = (message: string) => {
    setNotice(message);

    if (noticeTimerRef.current) {
      clearTimeout(noticeTimerRef.current);
    }

    noticeTimerRef.current = setTimeout(() => setNotice(''), 3000);
  };

  const openPanel = (name: Panel) => {
    setPanel(current => current === name ? null : name);
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
  };

  const startListening = () => {
    if (typeof window === 'undefined') return;

    if (isListening) {
      stopListening();
      return;
    }

    const speechWindow = window as SpeechWindow;

    const SpeechAPI =
      speechWindow.SpeechRecognition ||
      speechWindow.webkitSpeechRecognition;

    if (!SpeechAPI) {
      showNotice('Speech recognition is not supported in this browser. Try Chrome.');
      return;
    }

    try {
      const recognition = new SpeechAPI();
      const basePrompt = promptText.trim();

      recognition.lang = 'en-US';
      recognition.continuous = false;
      recognition.interimResults = true;

      recognition.onresult = (event) => {
        let transcript = '';

        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }

        const fullTranscript = transcript.trim();

        setPromptText(
          basePrompt
            ? `${basePrompt} ${fullTranscript}`
            : fullTranscript
        );
      };

      recognition.onerror = (event) => {
        setIsListening(false);

        if (event.error === 'not-allowed') {
          showNotice('Microphone permission denied. Allow microphone access in your browser.');
        } else {
          showNotice('Voice recognition stopped. Please try again.');
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();

      setIsListening(true);
      showNotice('Listening... speak now.');
    } catch {
      setIsListening(false);
      showNotice('Could not start the microphone. Please try again.');
    }
  };

  const stopSpeaking = () => {
    if (
      typeof window !== 'undefined' &&
      'speechSynthesis' in window
    ) {
      window.speechSynthesis.cancel();
    }

    setIsSpeaking(false);
  };

  const speakResponse = (response: string) => {
    if (
      typeof window === 'undefined' ||
      !('speechSynthesis' in window)
    ) {
      showNotice('Speech playback is not supported in this browser.');
      return;
    }

    stopSpeaking();

    const utterance = new SpeechSynthesisUtterance(response);

    utterance.lang = 'en-US';
    utterance.rate = 1;
    utterance.pitch = 1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const sendPrompt = () => {
    const message = promptText.trim();

    if (!message) return;

    stopListening();
    stopSpeaking();

    const demoResponse =
      'This is a NOVA AI demonstration response. Your message has been received by the dashboard interface. Connect an AI model through the backend to generate real answers.';

    setLastResponse(demoResponse);
    setPromptText('');

    if (voiceMode) {
      speakResponse(demoResponse);
    }

    showNotice(
      'Demo message submitted. Real AI connection is coming in the integration stage.'
    );
  };

  const startNewChat = () => {
    stopListening();
    stopSpeaking();

    setPromptText('');
    setLastResponse('');
    setPanel(null);

    showNotice('New chat started.');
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

  return (
    <main className="nova">
      <div className="space-bg" />
      <div className="glow glow-blue" />
      <div className="glow glow-purple" />
      <div className="stars">✦　 ·　 ✧　　·　 ✦　　·　 ✧</div>

      <header className="topbar">
        <button
          className="icon-btn"
          onClick={() => openPanel('menu')}
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>

        <div className="brand">
          <span className="brand-star">✦</span>
          <span>NOVA AI</span>
        </div>

        <div className="top-actions">
          <button
            className="icon-btn"
            onClick={startNewChat}
            aria-label="New chat"
          >
            <PenSquare size={21} />
          </button>

          <button
            className="icon-btn"
            onClick={() => openPanel('options')}
            aria-label="Chat options"
          >
            <MoreVertical size={23} />
          </button>
        </div>
      </header>

      <section className="workspace">
        <button
          className="creative-trigger"
          onClick={() => openPanel('studios')}
        >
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
            <button
              className="create-button"
              onClick={() => openPanel('studios')}
            >
              <Sparkles size={19} />
              Create something
            </button>

            <button
              className="projects-button"
              onClick={() => openPanel('menu')}
            >
              <Folder size={18} />
              Projects
            </button>
          </div>
        </div>

        {lastResponse && (
          <div className="response-card">
            <div className="response-header">
              <span className="response-badge">
                <Sparkles size={14} /> NOVA AI Response
              </span>

              <button
                className="speak-btn"
                onClick={() =>
                  isSpeaking
                    ? stopSpeaking()
                    : speakResponse(lastResponse)
                }
                aria-label={isSpeaking ? 'Stop audio' : 'Read aloud'}
              >
                {isSpeaking
                  ? <VolumeX size={16} />
                  : <Volume2 size={16} />}

                <span>{isSpeaking ? 'Stop' : 'Listen'}</span>
              </button>
            </div>

            <p className="response-body">{lastResponse}</p>
          </div>
        )}
      </section>

      {notice && (
        <div className="toast-notice" role="status">
          <CheckCircle2 size={16} />
          <span>{notice}</span>
        </div>
      )}

      <footer className="prompt-dock">
        <div className="prompt-box">
          <button
            className="dock-icon"
            onClick={() => showNotice('File upload picker coming in backend integration.')}
            aria-label="Add attachment"
          >
            <Plus size={20} />
          </button>

          <input
            type="text"
            value={promptText}
            onChange={(e) => setPromptText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendPrompt()}
            placeholder={
              isListening
                ? 'Listening...'
                : 'Ask NOVA AI anything...'
            }
            aria-label="Prompt input"
          />

          <button
            className={`dock-icon ${isListening ? 'active-mic' : ''}`}
            onClick={startListening}
            aria-label={isListening ? 'Stop listening' : 'Voice input'}
          >
            {isListening
              ? <Square size={16} />
              : <Mic size={20} />}
          </button>

          {promptText.trim() ? (
            <button
              className="send-btn"
              onClick={sendPrompt}
              aria-label="Send prompt"
            >
              <ArrowUp size={18} />
            </button>
          ) : (
            <button
              className={`voice-mode-btn ${voiceMode ? 'voice-active' : ''}`}
              onClick={() => {
                const nextMode = !voiceMode;

                setVoiceMode(nextMode);

                if (!nextMode) {
                  stopSpeaking();
                }

                showNotice(
                  nextMode
                    ? 'Voice mode enabled. NOVA will read responses aloud.'
                    : 'Voice mode turned off.'
                );
              }}
              aria-label="Toggle voice mode"
            >
              <AudioLines size={19} />
            </button>
          )}
        </div>
      </footer>

      {panel && (
        <div
          className="backdrop"
          onClick={() => setPanel(null)}
        />
      )}

      {panel === 'menu' && (
        <aside className="drawer drawer-left">
          <div className="drawer-header">
            <div className="brand">
              <span className="brand-star">✦</span>
              <span>NOVA AI</span>
            </div>

            <button
              className="icon-btn"
              onClick={() => setPanel(null)}
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>

          <nav className="drawer-list">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.label}
                  className="drawer-item"
                  onClick={() => {
                    setPanel(null);
                    showNotice(`${item.label} selected. Feature integration pending.`);
                  }}
                >
                  <Icon size={19} />
                  <span className="item-label">{item.label}</span>
                  {item.badge && (
                    <span className="pill-badge">{item.badge}</span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="drawer-footer">
            <button
              className="upgrade-card"
              onClick={() => {
                setPanel(null);
                showNotice('NOVA Pro plans preview.');
              }}
            >
              <Crown size={18} />

              <div>
                <strong>Upgrade to NOVA Pro</strong>
                <span>Unlock all Creative Studios</span>
              </div>

              <ChevronRight size={16} />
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
                onClick={() => {
                  setPanel(null);
                  showNotice('Settings selected. Feature integration pending.');
                }}
                aria-label="Settings"
              >
                <Settings size={19} />
              </button>
            </div>
          </div>
        </aside>
      )}

      {panel === 'studios' && (
        <aside className="sheet">
          <div className="drawer-header">
            <div className="sheet-title">
              <Sparkles size={19} />
              <span>Creative Studios</span>
            </div>

            <button
              className="icon-btn"
              onClick={() => setPanel(null)}
              aria-label="Close studios"
            >
              <X size={22} />
            </button>
          </div>

          <div className="studio-grid">
            {studioItems.map((studio) => {
              const Icon = studio.icon;

              return (
                <button
                  key={studio.label}
                  className="studio-card"
                  onClick={() => {
                    setPanel(null);
                    showNotice(`${studio.label} selected. Studio integration pending.`);
                  }}
                >
                  <div className="studio-icon">
                    <Icon size={22} />
                  </div>

                  <span>{studio.label}</span>
                  <ChevronRight size={16} className="studio-arrow" />
                </button>
              );
            })}
          </div>
        </aside>
      )}

      {panel === 'options' && (
        <aside className="sheet">
          <div className="drawer-header">
            <span className="sheet-title">Chat Options</span>

            <button
              className="icon-btn"
              onClick={() => setPanel(null)}
              aria-label="Close options"
            >
              <X size={22} />
            </button>
          </div>

          <div className="drawer-list">
            {optionItems.map((opt) => {
              const Icon = opt.icon;

              return (
                <button
                  key={opt.label}
                  className="drawer-item"
                  onClick={() => {
                    setPanel(null);
                    showNotice(`${opt.label} selected. Feature integration pending.`);
                  }}
                >
                  <Icon size={18} />
                  <span className="item-label">{opt.label}</span>
                </button>
              );
            })}

            <button
              className="drawer-item danger"
              onClick={() => {
                startNewChat();
                showNotice('Chat cleared.');
              }}
            >
              <Trash2 size={18} />
              <span className="item-label">Delete chat</span>
            </button>
          </div>
        </aside>
      )}

      <style jsx global>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          background: #060913;
          color: #f8fafc;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          overflow-x: hidden;
        }

        .nova {
          position: relative;
          min-height: 100dvh;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          background: radial-gradient(circle at 50% 25%, #0f172a 0%, #060913 75%);
        }

        .space-bg {
          position: fixed;
          inset: 0;
          pointer-events: none;
          background-image: radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1px);
          background-size: 36px 36px;
          opacity: 0.25;
        }

        .glow {
          position: fixed;
          width: 320px;
          height: 320px;
          border-radius: 50%;
          filter: blur(95px);
          pointer-events: none;
          opacity: 0.45;
        }

        .glow-blue {
          top: 12%;
          left: -80px;
          background: #2563eb;
        }

        .glow-purple {
          top: 22%;
          right: -80px;
          background: #7c3aed;
        }

        .stars {
          position: fixed;
          top: 72px;
          width: 100%;
          text-align: center;
          color: rgba(196, 181, 253, 0.45);
          font-size: 13px;
          letter-spacing: 6px;
          pointer-events: none;
        }

        .topbar {
          position: relative;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 18px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.07);
          backdrop-filter: blur(12px);
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 700;
          letter-spacing: 1.4px;
          font-size: 16px;
        }

        .brand-star {
          color: #60a5fa;
          font-size: 18px;
        }

        .top-actions {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .icon-btn {
          background: transparent;
          border: none;
          color: #e2e8f0;
          padding: 8px;
          border-radius: 10px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .icon-btn:hover {
          background: rgba(255, 255, 255, 0.08);
        }

        .workspace {
          position: relative;
          z-index: 5;
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 20px 20px 110px;
          text-align: center;
          gap: 24px;
        }

        .creative-trigger {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 18px;
          border-radius: 999px;
          border: 1px solid rgba(147, 197, 253, 0.3);
          background: rgba(30, 41, 59, 0.65);
          color: #e0f2fe;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          backdrop-filter: blur(10px);
        }

        .hero {
          display: flex;
          flex-direction: column;
          align-items: center;
          max-width: 440px;
        }

        .nova-orb {
          position: relative;
          width: 132px;
          height: 132px;
          margin-bottom: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .orb-core {
          width: 68px;
          height: 68px;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 30%, #93c5fd, #6366f1 55%, #3b0764);
          box-shadow: 0 0 36px rgba(99, 102, 241, 0.75);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 26px;
          color: #ffffff;
        }

        .orbit {
          position: absolute;
          border-radius: 50%;
          border: 1px solid rgba(165, 180, 252, 0.35);
          animation: spin 12s linear infinite;
        }

        .orbit-one {
          inset: 6px;
          transform: rotateX(65deg) rotateY(20deg);
        }

        .orbit-two {
          inset: 14px;
          border-color: rgba(96, 165, 250, 0.45);
          animation-duration: 9s;
          animation-direction: reverse;
        }

        .orbit-three {
          inset: 0;
          border-style: dashed;
          opacity: 0.4;
          animation-duration: 18s;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        .hero h1 {
          font-size: 32px;
          line-height: 1.2;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .hero h1 span {
          background: linear-gradient(90deg, #60a5fa, #a78bfa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero p {
          color: #94a3b8;
          font-size: 15px;
          line-height: 1.5;
          margin-bottom: 26px;
        }

        .hero-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .create-button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 22px;
          border-radius: 999px;
          border: none;
          background: linear-gradient(90deg, #3b82f6, #7c3aed);
          color: #fff;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          box-shadow: 0 8px 24px rgba(124, 58, 237, 0.4);
        }

        .projects-button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: rgba(15, 23, 42, 0.75);
          color: #f1f5f9;
          font-weight: 500;
          font-size: 14px;
          cursor: pointer;
        }

        .response-card {
          width: 100%;
          max-width: 520px;
          text-align: left;
          background: rgba(15, 23, 42, 0.85);
          border: 1px solid rgba(148, 163, 184, 0.2);
          border-radius: 16px;
          padding: 16px;
          backdrop-filter: blur(12px);
        }

        .response-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .response-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 600;
          color: #93c5fd;
        }

        .speak-btn {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: rgba(255, 255, 255, 0.08);
          border: none;
          color: #e2e8f0;
          padding: 5px 10px;
          border-radius: 999px;
          font-size: 12px;
          cursor: pointer;
        }

        .response-body {
          font-size: 14px;
          line-height: 1.55;
          color: #e2e8f0;
        }

        .toast-notice {
          position: fixed;
          bottom: 86px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 30;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(30, 41, 59, 0.95);
          border: 1px solid rgba(96, 165, 250, 0.35);
          color: #f8fafc;
          padding: 9px 16px;
          border-radius: 999px;
          font-size: 13px;
          white-space: nowrap;
          max-width: 92vw;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .prompt-dock {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 15;
          padding: 12px 16px 18px;
          background: linear-gradient(to top, #060913 70%, transparent);
          display: flex;
          justify-content: center;
        }

        .prompt-box {
          width: 100%;
          max-width: 640px;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 10px;
          border-radius: 999px;
          background: rgba(15, 23, 42, 0.92);
          border: 1px solid rgba(255, 255, 255, 0.14);
          backdrop-filter: blur(14px);
        }

        .prompt-box input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: #f8fafc;
          font-size: 15px;
          min-width: 0;
        }

        .prompt-box input::placeholder {
          color: #64748b;
        }

        .dock-icon {
          background: transparent;
          border: none;
          color: #cbd5e1;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
        }

        .dock-icon.active-mic {
          background: rgba(239, 68, 68, 0.2);
          color: #f87171;
        }

        .voice-mode-btn,
        .send-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: none;
          background: rgba(255, 255, 255, 0.12);
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
        }

        .send-btn,
        .voice-mode-btn.voice-active {
          background: linear-gradient(135deg, #3b82f6, #7c3aed);
        }

        .backdrop {
          position: fixed;
          inset: 0;
          background: rgba(2, 6, 23, 0.72);
          z-index: 40;
          backdrop-filter: blur(4px);
        }

        .drawer-left {
          position: fixed;
          top: 0;
          bottom: 0;
          left: 0;
          width: 290px;
          max-width: 84vw;
          background: #0b1120;
          border-right: 1px solid rgba(255, 255, 255, 0.1);
          z-index: 50;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 16px;
        }

        .sheet {
          position: fixed;
          left: 0;
          right: 0;
          bottom: 0;
          max-width: 560px;
          margin: 0 auto;
          background: #0b1120;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 22px 22px 0 0;
          z-index: 50;
          padding: 18px 18px 28px;
        }

        .drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
        }

        .sheet-title {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
          font-size: 16px;
        }

        .drawer-list {
          display: flex;
          flex-direction: column;
          gap: 4px;
          overflow-y: auto;
        }

        .drawer-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 11px 12px;
          border-radius: 12px;
          background: transparent;
          border: none;
          color: #e2e8f0;
          font-size: 14px;
          cursor: pointer;
          text-align: left;
        }

        .drawer-item:hover {
          background: rgba(255, 255, 255, 0.07);
        }

        .drawer-item.danger {
          color: #f87171;
        }

        .item-label {
          flex: 1;
        }

        .pill-badge {
          font-size: 11px;
          padding: 2px 8px;
          border-radius: 999px;
          background: rgba(96, 165, 250, 0.18);
          color: #93c5fd;
        }

        .drawer-footer {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }

        .upgrade-card {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px;
          border-radius: 14px;
          border: 1px solid rgba(167, 139, 250, 0.3);
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.18), rgba(124, 58, 237, 0.22));
          color: #f8fafc;
          text-align: left;
          cursor: pointer;
        }

        .upgrade-card div {
          flex: 1;
          display: flex;
          flex-direction: column;
          font-size: 12px;
        }

        .upgrade-card span {
          color: #cbd5e1;
          font-size: 11px;
        }

        .profile-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .profile-meta {
          flex: 1;
          display: flex;
          flex-direction: column;
          font-size: 13px;
        }

        .profile-meta span {
          font-size: 11px;
          color: #94a3b8;
        }

        .studio-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }

        .studio-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 10px;
          padding: 14px;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(15, 23, 42, 0.8);
          color: #f8fafc;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          text-align: left;
        }

        .studio-icon {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(99, 102, 241, 0.2);
          color: #a5b4fc;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .studio-arrow {
          color: #64748b;
          align-self: flex-end;
        }

        @media (min-width: 768px) {
          .topbar {
            padding: 20px 32px;
          }

          .hero h1 {
            font-size: 42px;
          }

          .workspace {
            padding-bottom: 130px;
          }
        }

        @media (max-width: 380px) {
          .hero h1 {
            font-size: 27px;
          }

          .workspace {
            padding-left: 12px;
            padding-right: 12px;
          }

          .prompt-dock {
            padding-left: 9px;
            padding-right: 9px;
          }
        }
      `}</style>
    </main>
  );
}
