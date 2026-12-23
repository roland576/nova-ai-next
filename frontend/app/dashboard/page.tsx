
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Menu, X, Plus, Mic, AudioLines, Sparkles, PenSquare,
  MoreVertical, Folder, Music, Film, Code2, BookOpen,
  CheckCircle2, Share2, Pin, Lock, FolderPlus, FileUp,
  Search, Smartphone, Archive, Trash2, ArrowUp,
  ChevronRight, Volume2, VolumeX, Square
} from 'lucide-react';

import MainMenu from './components/MainMenu';
import { supabase } from '../../lib/supabase';

type Panel = 'menu' | 'studios' | 'options' | null;

type SpeechRecognitionResultEvent = {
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
  const router = useRouter();

  const [panel, setPanel] = useState<Panel>(null);
  const [promptText, setPromptText] = useState('');
  const [notice, setNotice] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [lastResponse, setLastResponse] = useState('');
  const [lastQuestion, setLastQuestion] = useState('');
  const [voiceMode, setVoiceMode] = useState(false);

  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const noticeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const studioItems = [
    {
      label: 'Movie studio',
      icon: Film,
      description: 'Create videos and films',
      href: '/dashboard/movie-studio',
    },
    {
      label: 'Music studio',
      icon: Music,
      description: 'Create music and audio',
      href: '/dashboard/music-studio',
    },
    {
      label: 'Author centre',
      icon: BookOpen,
      description: 'Write and develop content',
    },
    {
      label: 'Development centre',
      icon: Code2,
      description: 'Build apps and software',
    },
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

  const showNotice = (message: string) => {
    setNotice(message);

    if (noticeTimerRef.current) {
      clearTimeout(noticeTimerRef.current);
    }

    noticeTimerRef.current = setTimeout(() => {
      setNotice('');
    }, 3500);
  };

  const closePanel = () => setPanel(null);

  const openPanel = (name: Panel) => {
    setPanel(current => current === name ? null : name);
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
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
      showNotice('Audio playback is not supported in this browser.');
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(response);

    utterance.lang = 'en-US';
    utterance.rate = 1;
    utterance.pitch = 1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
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
      showNotice('Voice input is not supported here. Try Chrome.');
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

        const spokenText = transcript.trim();

        setPromptText(
          basePrompt
            ? `${basePrompt} ${spokenText}`
            : spokenText
        );
      };

      recognition.onerror = (event) => {
        setIsListening(false);

        if (event.error === 'not-allowed') {
          showNotice('Microphone permission was denied.');
        } else {
          showNotice('Voice input stopped. Please try again.');
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();

      setIsListening(true);
      showNotice('Listening. Speak your request.');
    } catch {
      setIsListening(false);
      showNotice('Could not start voice input. Please try again.');
    }
  };

  // REAL NOVA AI BACKEND CONNECTION
  const sendPrompt = async () => {
    const message = promptText.trim();

    if (isGenerating) return;

    if (!message) {
      showNotice('Type or speak a message first.');
      return;
    }

    stopListening();
    stopSpeaking();

    setLastQuestion(message);
    setLastResponse('');
    setIsGenerating(true);
    setPromptText('');

    try {
      // Retrieve the authenticated Supabase session.
      const { data: sessionData, error: sessionError } =
        await supabase.auth.getSession();

      if (sessionError) {
        throw new Error('Unable to verify your NOVA login session.');
      }

      const accessToken = sessionData.session?.access_token;

      if (!accessToken) {
        throw new Error(
          'Please sign in with your NOVA account before using AI generation. Your current login may still be using demonstration authentication.'
        );
      }

      // Backend URL must point to the deployed NOVA backend.
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;

      if (!apiUrl) {
        throw new Error(
          'NOVA backend URL is not configured. Set NEXT_PUBLIC_API_URL in your deployment environment.'
        );
      }

      const response = await fetch(
        `${apiUrl.replace(/\/$/, '')}/api/ai/generate`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            department: 'chat',
            prompt: message,
          }),
        }
      );

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.message ||
          `NOVA backend returned an error (${response.status}).`
        );
      }

      const answer = result.content;

      if (typeof answer !== 'string' || !answer.trim()) {
        throw new Error('NOVA AI returned an empty response.');
      }

      setLastResponse(answer);

      if (voiceMode) {
        speakResponse(answer);
      }

      showNotice('NOVA AI response received.');

    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'An unexpected error occurred.';

      setLastResponse(
        `Unable to generate a response:\n\n${errorMessage}`
      );

      showNotice(errorMessage);

    } finally {
      setIsGenerating(false);
    }
  };

  const startNewChat = () => {
    stopListening();
    stopSpeaking();

    setPromptText('');
    setLastResponse('');
    setLastQuestion('');
    setPanel(null);

    showNotice('A new chat has been started.');
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPanel(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);

      recognitionRef.current?.abort();
      window.speechSynthesis?.cancel();

      if (noticeTimerRef.current) {
        clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  return (
    <main className="nova">
      <div className="space-bg" />
      <div className="glow glow-blue" />
      <div className="glow glow-purple" />

      <div className="stars">
        ✦　 ·　 ✧　　·　 ✦　　·　 ✧
      </div>

      {/* TOP NAVIGATION */}

      <header className="topbar">
        <button
          type="button"
          className="icon-btn"
          onClick={() => openPanel('menu')}
          aria-label="Open main menu"
        >
          <Menu size={24} />
        </button>

        <div className="brand">
          <span className="brand-star">✦</span>
          <span>NOVA AI</span>
        </div>

        <div className="top-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={startNewChat}
            aria-label="Start new chat"
          >
            <PenSquare size={21} />
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={() => openPanel('options')}
            aria-label="Open chat options"
          >
            <MoreVertical size={23} />
          </button>
        </div>
      </header>

      {/* MAIN WORKSPACE */}

      <section className="workspace">
        <button
          type="button"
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

          <div className="hero-label">
            YOUR INTELLIGENT WORKSPACE
          </div>

          <h1>
            What is in your
            <br />
            mind <span>we solve it.</span>
          </h1>

          <p>
            Your ideas. Your vision.
            One intelligent workspace.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="create-button"
              onClick={() => openPanel('studios')}
            >
              <Sparkles size={19} />
              Create something
            </button>

            <button
              type="button"
              className="projects-button"
              onClick={() => {
                setPanel('menu');
                showNotice('Choose Projects from the main menu.');
              }}
            >
              <Folder size={18} />
              Projects
            </button>
          </div>
        </div>

        {/* RESPONSE AREA */}

        {(lastResponse || isGenerating) && (
          <div className="response-card">
            <div className="response-header">
              <span className="response-badge">
                <Sparkles size={14} />
                NOVA AI RESPONSE
              </span>

              {!isGenerating && lastResponse && (
                <button
                  type="button"
                  className="speak-btn"
                  onClick={() =>
                    isSpeaking
                      ? stopSpeaking()
                      : speakResponse(lastResponse)
                  }
                >
                  {isSpeaking
                    ? <VolumeX size={16} />
                    : <Volume2 size={16} />}

                  <span>{isSpeaking ? 'Stop' : 'Listen'}</span>
                </button>
              )}
            </div>

            <div className="question-preview">
              <span>Your message</span>
              <p>{lastQuestion}</p>
            </div>

            {isGenerating ? (
              <p className="response-body">
                NOVA AI is processing your request...
              </p>
            ) : (
              <p className="response-body">{lastResponse}</p>
            )}
          </div>
        )}
      </section>

      {/* NOTIFICATION */}

      {notice && (
        <div className="toast-notice" role="status">
          <CheckCircle2 size={17} />
          <span>{notice}</span>

          <button
            type="button"
            onClick={() => setNotice('')}
            aria-label="Dismiss notification"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* ASK NOVA INPUT */}

      <footer className="prompt-dock">
        <div className="prompt-box">
          <button
            type="button"
            className="dock-icon"
            onClick={() =>
              showNotice('File attachments will be enabled during backend integration.')
            }
            aria-label="Add attachment"
          >
            <Plus size={21} />
          </button>

          <input
            type="text"
            value={promptText}
            onChange={(event) => setPromptText(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                sendPrompt();
              }
            }}
            placeholder={
              isListening
                ? 'Listening...'
                : 'Ask NOVA AI anything...'
            }
            aria-label="Ask NOVA AI"
          />

          <button
            type="button"
            className={`dock-icon ${isListening ? 'active-mic' : ''}`}
            onClick={startListening}
            aria-label={isListening ? 'Stop voice input' : 'Start voice input'}
          >
            {isListening
              ? <Square size={17} />
              : <Mic size={20} />}
          </button>

          {promptText.trim() || isGenerating ? (
            <button
              type="button"
              className="send-btn"
              onClick={sendPrompt}
              disabled={isGenerating}
              aria-label={isGenerating ? 'Generating response' : 'Send message'}
            >
              {isGenerating ? '...' : <ArrowUp size={20} />}
            </button>
          ) : (
            <button
              type="button"
              className={`voice-mode-btn ${voiceMode ? 'voice-active' : ''}`}
              onClick={() => {
                const nextMode = !voiceMode;

                setVoiceMode(nextMode);

                if (!nextMode) {
                  stopSpeaking();
                }

                showNotice(
                  nextMode
                    ? 'Voice responses enabled.'
                    : 'Voice responses disabled.'
                );
              }}
              aria-label="Toggle voice responses"
            >
              <AudioLines size={20} />
            </button>
          )}
        </div>

        <p className="dock-caption">
          NOVA AI can make mistakes. Check important information.
        </p>
      </footer>

      {/* BACKDROP */}

      {panel && (
        <div
          className="backdrop"
          onClick={closePanel}
          aria-hidden="true"
        />
      )}

      {/* MAIN MENU */}

      {panel === 'menu' && (
        <MainMenu
          onClose={closePanel}
          onSelect={(name) => {
            closePanel();

            showNotice(
              `${name} selected. Its full functionality will be connected in a later stage.`
            );
          }}
        />
      )}

      {/* CREATIVE STUDIOS */}

      {panel === 'studios' && (
        <aside className="sheet">
          <div className="drawer-header">
            <div className="sheet-title">
              <Sparkles size={20} />
              <span>Creative Studios</span>
            </div>

            <button
              type="button"
              className="icon-btn"
              onClick={closePanel}
              aria-label="Close studios"
            >
              <X size={22} />
            </button>
          </div>

          <p className="sheet-description">
            Choose a workspace to start creating.
          </p>

          <div className="studio-grid">
            {studioItems.map((studio) => {
              const Icon = studio.icon;

              return (
                <button
                  type="button"
                  key={studio.label}
                  className="studio-card"
                  onClick={() => {
                    closePanel();

                    if (studio.href) {
                      router.push(studio.href);
                      return;
                    }

                    showNotice(
                      `${studio.label} selected. Studio functionality is not connected yet.`
                    );
                  }}
                >
                  <div className="studio-icon">
                    <Icon size={23} />
                  </div>

                  <span className="studio-name">
                    {studio.label}
                  </span>

                  <span className="studio-description">
                    {studio.description}
                  </span>

                  <ChevronRight
                    size={17}
                    className="studio-arrow"
                  />
                </button>
              );
            })}
          </div>

          <div className="sheet-bottom">
            <span>More creative tools will be added.</span>
          </div>
        </aside>
      )}

      {/* CHAT OPTIONS */}

      {panel === 'options' && (
        <aside className="sheet">
          <div className="drawer-header">
            <div className="sheet-title">
              Chat Options
            </div>

            <button
              type="button"
              className="icon-btn"
              onClick={closePanel}
              aria-label="Close options"
            >
              <X size={22} />
            </button>
          </div>

          <p className="sheet-description">
            Manage this conversation.
          </p>

          <div className="drawer-list">
            {optionItems.map((option) => {
              const Icon = option.icon;

              return (
                <button
                  type="button"
                  key={option.label}
                  className="drawer-item"
                  onClick={() => {
                    closePanel();

                    showNotice(
                      `${option.label} is awaiting its feature integration.`
                    );
                  }}
                >
                  <Icon size={19} />
                  <span className="item-label">
                    {option.label}
                  </span>
                  <ChevronRight size={15} className="option-arrow" />
                </button>
              );
            })}

            <button
              type="button"
              className="drawer-item danger"
              onClick={startNewChat}
            >
              <Trash2 size={19} />
              <span className="item-label">Clear current chat</span>
            </button>
          </div>
        </aside>
      )}

      {/* DASHBOARD STYLES */}

      <style jsx global>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html,
        body {
          min-height: 100%;
          background: #060913;
          color: #f8fafc;
          font-family: -apple-system, BlinkMacSystemFont,
            'Segoe UI', Roboto, sans-serif;
          overflow-x: hidden;
        }

        button {
          font: inherit;
        }

        button:focus-visible,
        input:focus-visible {
          outline: 2px solid #60a5fa;
          outline-offset: 3px;
        }

        .nova {
          position: relative;
          isolation: isolate;
          min-height: 100dvh;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          background:
            radial-gradient(
              circle at 50% 27%,
              #111d38 0%,
              #090e1c 48%,
              #060913 80%
            );
        }

        .space-bg {
          position: fixed;
          inset: 0;
          z-index: -2;
          pointer-events: none;
          background-image:
            radial-gradient(
              rgba(255,255,255,0.2) 1px,
              transparent 1px
            );
          background-size: 36px 36px;
          opacity: 0.22;
        }

        .glow {
          position: fixed;
          z-index: -1;
          width: 320px;
          height: 320px;
          border-radius: 50%;
          filter: blur(100px);
          pointer-events: none;
          opacity: 0.38;
        }

        .glow-blue {
          top: 12%;
          left: -100px;
          background: #2563eb;
        }

        .glow-purple {
          top: 22%;
          right: -100px;
          background: #7c3aed;
        }

        .stars {
          position: absolute;
          top: 75px;
          left: 0;
          width: 100%;
          text-align: center;
          color: rgba(196,181,253,0.4);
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
          min-height: 66px;
          padding: 12px 18px;
          border-bottom: 1px solid rgba(255,255,255,0.07);
          background: rgba(6,9,19,0.35);
          backdrop-filter: blur(14px);
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 16px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .brand-star {
          color: #60a5fa;
          font-size: 20px;
        }

        .icon-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 9px;
          border: none;
          border-radius: 11px;
          color: #e2e8f0;
          background: transparent;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .icon-btn:hover {
          background: rgba(255,255,255,0.09);
        }

        .top-actions {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .workspace {
          position: relative;
          z-index: 2;
          flex: 1;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 26px;
          padding: 35px 20px 155px;
          text-align: center;
        }

        .creative-trigger {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 10px 18px;
          border: 1px solid rgba(147,197,253,0.3);
          border-radius: 999px;
          color: #e0f2fe;
          background: rgba(30,41,59,0.65);
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          backdrop-filter: blur(12px);
          transition: border 0.2s, transform 0.2s;
        }

        .creative-trigger:hover {
          border-color: #60a5fa;
          transform: translateY(-2px);
        }

        .arrow {
          margin-left: 5px;
          color: #93c5fd;
        }

        .hero {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          max-width: 540px;
        }

        .nova-orb {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 148px;
          height: 148px;
          margin-bottom: 25px;
        }

        .orb-core {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 72px;
          height: 72px;
          border-radius: 50%;
          color: white;
          font-size: 29px;
          background:
            radial-gradient(
              circle at 30% 30%,
              #bfdbfe,
              #6366f1 55%,
              #3b0764
            );
          box-shadow:
            0 0 28px rgba(99,102,241,0.8),
            0 0 75px rgba(59,130,246,0.3);
          animation: orbPulse 4s ease-in-out infinite;
        }

        .orbit {
          position: absolute;
          border: 1px solid rgba(165,180,252,0.35);
          border-radius: 50%;
          animation: spin 12s linear infinite;
        }

        .orbit-one {
          inset: 7px;
          transform: rotateX(65deg) rotateY(20deg);
        }

        .orbit-two {
          inset: 17px;
          border-color: rgba(96,165,250,0.5);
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

        @keyframes orbPulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.07);
          }
        }

        .hero-label {
          margin-bottom: 12px;
          color: #93c5fd;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.5px;
        }

        .hero h1 {
          margin-bottom: 13px;
          font-size: clamp(29px, 6vw, 45px);
          line-height: 1.18;
          font-weight: 800;
          letter-spacing: -1.3px;
        }

        .hero h1 span {
          background: linear-gradient(90deg, #60a5fa, #a78bfa);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero > p {
          max-width: 360px;
          margin-bottom: 26px;
          color: #94a3b8;
          font-size: 15px;
          line-height: 1.6;
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 12px;
        }

        .create-button,
        .projects-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 44px;
          padding: 12px 20px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 650;
          cursor: pointer;
          transition: transform 0.2s, filter 0.2s;
        }

        .create-button:hover,
        .projects-button:hover {
          transform: translateY(-2px);
          filter: brightness(1.12);
        }

        .create-button {
          border: none;
          color: white;
          background: linear-gradient(90deg, #3b82f6, #7c3aed);
          box-shadow: 0 8px 26px rgba(124,58,237,0.3);
        }

        .projects-button {
          border: 1px solid rgba(255,255,255,0.16);
          color: #f1f5f9;
          background: rgba(15,23,42,0.75);
        }

        .response-card {
          width: 100%;
          max-width: 540px;
          padding: 17px;
          border: 1px solid rgba(148,163,184,0.2);
          border-radius: 18px;
          color: #e2e8f0;
          background: rgba(15,23,42,0.88);
          text-align: left;
          backdrop-filter: blur(14px);
        }

        .response-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 14px;
        }

        .response-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #93c5fd;
          font-size: 11px;
          font-weight: 750;
          letter-spacing: 0.7px;
        }

        .speak-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 11px;
          border: none;
          border-radius: 999px;
          color: #e2e8f0;
          background: rgba(255,255,255,0.09);
          font-size: 12px;
          cursor: pointer;
        }

        .question-preview {
          margin-bottom: 13px;
          padding: 10px 12px;
          border-left: 2px solid #60a5fa;
          border-radius: 5px;
          background: rgba(96,165,250,0.08);
        }

        .question-preview span {
          display: block;
          margin-bottom: 5px;
          color: #93c5fd;
          font-size: 11px;
          font-weight: 700;
        }

        .question-preview p,
        .response-body {
          color: #e2e8f0;
          font-size: 13px;
          line-height: 1.6;
          overflow-wrap: anywhere;
        }

        .response-body {
          white-space: pre-wrap;
        }

        .toast-notice {
          position: fixed;
          z-index: 70;
          bottom: 112px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: 9px;
          width: max-content;
          max-width: 92vw;
          padding: 10px 13px;
          border: 1px solid rgba(96,165,250,0.35);
          border-radius: 14px;
          color: #f8fafc;
          background: rgba(15,23,42,0.97);
          font-size: 12px;
          line-height: 1.4;
          box-shadow: 0 8px 30px rgba(0,0,0,0.3);
        }

        .toast-notice > svg {
          flex-shrink: 0;
          color: #60a5fa;
        }

        .toast-notice button {
          display: inline-flex;
          padding: 3px;
          border: none;
          color: #94a3b8;
          background: transparent;
          cursor: pointer;
        }

        .prompt-dock {
          position: fixed;
          z-index: 15;
          right: 0;
          bottom: 0;
          left: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          padding: 15px 16px 17px;
          background: linear-gradient(
            to top,
            #060913 65%,
            rgba(6,9,19,0.9) 80%,
            transparent
          );
        }

        .prompt-box {
          display: flex;
          align-items: center;
          gap: 7px;
          width: 100%;
          max-width: 680px;
          min-height: 56px;
          padding: 7px 9px;
          border: 1px solid rgba(255,255,255,0.16);
          border-radius: 999px;
          background: rgba(15,23,42,0.96);
          box-shadow: 0 8px 35px rgba(0,0,0,0.25);
          backdrop-filter: blur(15px);
        }

        .prompt-box input {
          flex: 1;
          width: 0;
          min-width: 0;
          padding: 8px 2px;
          border: none;
          outline: none;
          color: #f8fafc;
          background: transparent;
          font-size: 14px;
        }

        .prompt-box input::placeholder {
          color: #718096;
        }

        .dock-icon,
        .voice-mode-btn,
        .send-btn {
          display: inline-flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border: none;
          border-radius: 50%;
          color: #cbd5e1;
          background: transparent;
          cursor: pointer;
          transition: background 0.2s;
        }

        .dock-icon:hover {
          background: rgba(255,255,255,0.08);
        }

        .dock-icon.active-mic {
          color: #f87171;
          background: rgba(239,68,68,0.18);
        }

        .voice-mode-btn,
        .send-btn {
          color: white;
          background: rgba(255,255,255,0.12);
        }

        .send-btn,
        .voice-mode-btn.voice-active {
          background: linear-gradient(135deg, #3b82f6, #7c3aed);
        }

        .send-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .dock-caption {
          color: #64748b;
          font-size: 10px;
          text-align: center;
        }

        .backdrop {
          position: fixed;
          inset: 0;
          z-index: 40;
          background: rgba(2,6,23,0.76);
          backdrop-filter: blur(5px);
        }

        /* CREATIVE STUDIOS AND OPTIONS */

        .sheet {
          position: fixed;
          z-index: 50;
          right: 0;
          bottom: 0;
          left: 0;
          width: 100%;
          max-width: 580px;
          max-height: 85dvh;
          margin: 0 auto;
          padding: 20px 19px 28px;
          overflow-y: auto;
          border: 1px solid rgba(255,255,255,0.12);
          border-bottom: none;
          border-radius: 24px 24px 0 0;
          color: #f8fafc;
          background: #0b1120;
          box-shadow: 0 -15px 50px rgba(0,0,0,0.3);
          animation: sheetUp 0.22s ease-out;
        }

        @keyframes sheetUp {
          from {
            transform: translateY(25px);
            opacity: 0.5;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 12px;
        }

        .sheet-title {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #f8fafc;
          font-size: 16px;
          font-weight: 750;
        }

        .sheet-title svg {
          color: #93c5fd;
        }

        .sheet-description {
          margin-bottom: 17px;
          color: #94a3b8;
          font-size: 13px;
        }

        .studio-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 11px;
        }

        .studio-card {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 9px;
          min-height: 142px;
          padding: 14px;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 15px;
          color: #f8fafc;
          background: rgba(15,23,42,0.85);
          text-align: left;
          cursor: pointer;
          transition: border 0.2s, transform 0.2s;
        }

        .studio-card:hover {
          transform: translateY(-2px);
          border-color: rgba(96,165,250,0.5);
        }

        .studio-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 39px;
          height: 39px;
          border-radius: 11px;
          color: #a5b4fc;
          background: rgba(99,102,241,0.2);
        }

        .studio-name {
          font-size: 13px;
          font-weight: 700;
        }

        .studio-description {
          color: #94a3b8;
          font-size: 11px;
          line-height: 1.4;
        }

        .studio-arrow {
          position: absolute;
          top: 17px;
          right: 13px;
          color: #64748b;
        }

        .sheet-bottom {
          margin-top: 18px;
          padding-top: 13px;
          border-top: 1px solid rgba(255,255,255,0.08);
          color: #64748b;
          font-size: 11px;
          text-align: center;
        }

        .drawer-list {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .drawer-item {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 12px;
          border: none;
          border-radius: 11px;
          color: #e2e8f0;
          background: transparent;
          font-size: 14px;
          text-align: left;
          cursor: pointer;
        }

        .drawer-item:hover {
          background: rgba(255,255,255,0.07);
        }

        .item-label {
          flex: 1;
        }

        .option-arrow {
          color: #64748b;
        }

        .drawer-item.danger {
          margin-top: 7px;
          color: #f87171;
          border-top: 1px solid rgba(255,255,255,0.08);
          border-radius: 0 0 11px 11px;
        }

        /* TABLET AND DESKTOP */

        @media (min-width: 768px) {
          .topbar {
            min-height: 74px;
            padding: 16px 32px;
          }

          .workspace {
            padding-top: 45px;
            padding-bottom: 170px;
          }

          .nova-orb {
            width: 165px;
            height: 165px;
          }

          .orb-core {
            width: 80px;
            height: 80px;
          }

          .prompt-dock {
            padding-bottom: 22px;
          }

          .sheet {
            bottom: 25px;
            border: 1px solid rgba(255,255,255,0.12);
            border-radius: 22px;
          }

          .studio-card {
            min-height: 155px;
            padding: 18px;
          }
        }

        @media (max-width: 380px) {
          .topbar {
            padding-right: 11px;
            padding-left: 11px;
          }

          .brand {
            font-size: 14px;
          }

          .workspace {
            gap: 20px;
            padding-right: 12px;
            padding-left: 12px;
          }

          .hero h1 {
            font-size: 28px;
          }

          .hero > p {
            font-size: 13px;
          }

          .prompt-dock {
            padding-right: 9px;
            padding-left: 9px;
          }

          .prompt-box {
            gap: 4px;
          }

          .dock-icon,
          .voice-mode-btn,
          .send-btn {
            width: 34px;
            height: 34px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </main>
  );
}
