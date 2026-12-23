'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Menu, X, Plus, Mic, AudioLines, Sparkles, PenSquare,
  MoreVertical, Folder, CheckCircle2, Share2, Pin, Lock,
  FolderPlus, FileUp, Search, Smartphone, Archive, Trash2,
  ArrowUp, ChevronRight, Volume2, VolumeX, Square, Paperclip
} from 'lucide-react';

import MainMenu from './components/MainMenu';
import CreativeStudio from './components/CreativeStudio';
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

  const [authChecking, setAuthChecking] = useState(true);
  const [panel, setPanel] = useState<Panel>(null);
  const [promptText, setPromptText] = useState('');
  const [attachedFiles, setAttachedFiles] = useState<string[]>([]);
  const [notice, setNotice] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [lastResponse, setLastResponse] = useState('');
  const [lastQuestion, setLastQuestion] = useState('');
  const [voiceMode, setVoiceMode] = useState(false);

  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const noticeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // PROTECT THE DASHBOARD WITH SUPABASE AUTHENTICATION
  useEffect(() => {
    let mounted = true;

    const checkAuth = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      if (error || !data.session) {
        router.replace('/');
        return;
      }

      setAuthChecking(false);
    };

    checkAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session && mounted) {
        router.replace('/');
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [router]);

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
    setPanel((current) => (current === name ? null : name));
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    const names = files.map((file) => file.name);
    setAttachedFiles((prev) => [...prev, ...names]);
    showNotice(`${names.length} file(s) attached.`);
    event.target.value = '';
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    setIsSpeaking(false);
  };

  const speakResponse = (response: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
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
      speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;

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

        setPromptText(basePrompt ? `${basePrompt} ${spokenText}` : spokenText);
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

    if (!message && attachedFiles.length === 0) {
      showNotice('Type or speak a message first.');
      return;
    }

    stopListening();
    stopSpeaking();

    const fullPrompt =
      attachedFiles.length > 0
        ? `${message} [Attached: ${attachedFiles.join(', ')}]`.trim()
        : message;

    setLastQuestion(fullPrompt);
    setLastResponse('');
    setIsGenerating(true);
    setPromptText('');
    setAttachedFiles([]);

    try {
      const { data: sessionData, error: sessionError } =
        await supabase.auth.getSession();

      if (sessionError) {
        throw new Error('Unable to verify your NOVA login session.');
      }

      const accessToken = sessionData.session?.access_token;

      if (!accessToken) {
        router.replace('/');
        throw new Error('Please sign in before using NOVA AI.');
      }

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
            prompt: fullPrompt,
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

      setLastResponse(`Unable to generate a response:\n\n${errorMessage}`);
      showNotice(errorMessage);
    } finally {
      setIsGenerating(false);
    }
  };

  const startNewChat = () => {
    stopListening();
    stopSpeaking();

    setPromptText('');
    setAttachedFiles([]);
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

  if (authChecking) {
    return (
      <main className="nova">
        <p
          style={{
            color: '#93c5fd',
            textAlign: 'center',
            margin: 'auto',
          }}
        >
          Securing your NOVA workspace...
        </p>
      </main>
    );
  }

  return (
    <main className="nova">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />

      <div className="space-bg" />
      <div className="glow glow-blue" />
      <div className="glow glow-purple" />

      <div className="stars">✦　 ·　 ✧　　·　 ✦　　·　 ✧</div>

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

          <div className="hero-label">YOUR INTELLIGENT WORKSPACE</div>

          <h1>
            What is in your
            <br />
            mind <span>we solve it.</span>
          </h1>

          <p>Your ideas. Your vision. One intelligent workspace.</p>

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
                    isSpeaking ? stopSpeaking() : speakResponse(lastResponse)
                  }
                >
                  {isSpeaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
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

      <footer className="prompt-dock">
        {attachedFiles.length > 0 && (
          <div className="attachment-strip">
            {attachedFiles.map((file, idx) => (
              <span key={`${file}-${idx}`} className="attachment-chip">
                <Paperclip size={12} />
                <span>{file}</span>
                <button
                  type="button"
                  onClick={() =>
                    setAttachedFiles((prev) => prev.filter((_, i) => i !== idx))
                  }
                  aria-label={`Remove ${file}`}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}

        <div className="prompt-box">
          <button
            type="button"
            className="dock-icon"
            onClick={() => fileInputRef.current?.click()}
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
              isListening ? 'Listening...' : 'Ask NOVA AI anything...'
            }
            aria-label="Ask NOVA AI"
          />

          <button
            type="button"
            className={`dock-icon ${isListening ? 'active-mic' : ''}`}
            onClick={startListening}
            aria-label={isListening ? 'Stop voice input' : 'Start voice input'}
          >
            {isListening ? <Square size={17} /> : <Mic size={20} />}
          </button>

          {promptText.trim() || attachedFiles.length > 0 || isGenerating ? (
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

      {panel && (
        <div
          className="backdrop"
          onClick={closePanel}
          aria-hidden="true"
        />
      )}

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

      {/* WIRED CREATIVE STUDIOS DRAWER (Music, Movie, Development Centre, Author Centre) */}
      {panel === 'studios' && (
        <div className="studios-drawer-wrapper">
          <CreativeStudio
            isOpen={true}
            onClose={closePanel}
          />
        </div>
      )}

      {panel === 'options' && (
        <aside className="sheet">
          <div className="drawer-header">
            <div className="sheet-title">Chat Options</div>

            <button
              type="button"
              className="icon-btn"
              onClick={closePanel}
              aria-label="Close options"
            >
              <X size={22} />
            </button>
          </div>

          <p className="sheet-description">Manage this conversation.</p>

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
                  <span className="item-label">{option.label}</span>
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
          background: radial-gradient(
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
          background-image: radial-gradient(
            rgba(255, 255, 255, 0.2) 1px,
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
          color: rgba(196, 181, 253, 0.4);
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
          border-bottom: 1px solid rgba(255, 255, 255, 0.07);
          background: rgba(6, 9, 19, 0.35);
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
          background: rgba(255, 255, 255, 0.09);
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
          border: 1px solid rgba(147, 197, 253, 0.3);
          border-radius: 999px;
          color: #e0f2fe;
          background: rgba(30, 41, 59, 0.65);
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
          background: radial-gradient(
            circle at 30% 30%,
            #bfdbfe,
            #6366f1 55%,
            #3b0764
          );
          box-shadow: 0 0 28px rgba(99, 102, 241, 0.8),
            0 0 75px rgba(59, 130, 246, 0.3);
          animation: orbPulse 4s ease-in-out infinite;
        }

        .orbit {
          position: absolute;
          border: 1px solid rgba(165, 180, 252, 0.35);
          border-radius: 50%;
          animation: spin 12s linear infinite;
        }

        .orbit-one {
          inset: 7px;
          transform: rotateX(65deg) rotateY(20deg);
        }

        .orbit-two {
          inset: 17px;
          border-color: rgba(96, 165, 250, 0.5);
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
          0%,
          100% {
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

        .create-button {
          border: none;
          color: #ffffff;
          background: linear-gradient(135deg, #3b82f6, #7c3aed);
          box-shadow: 0 10px 25px rgba(99, 102, 241, 0.35);
        }

        .projects-button {
          border: 1px solid rgba(148, 163, 184, 0.25);
          color: #e2e8f0;
          background: rgba(15, 23, 42, 0.75);
        }

        .create-button:hover,
        .projects-button:hover {
          transform: translateY(-2px);
        }

        .response-card {
          width: 100%;
          max-width: 640px;
          text-align: left;
          padding: 18px 20px;
          border-radius: 18px;
          border: 1px solid rgba(96, 165, 250, 0.25);
          background: rgba(15, 23, 42, 0.85);
          backdrop-filter: blur(14px);
        }

        .response-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .response-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          font-weight: 700;
          color: #93c5fd;
          letter-spacing: 1px;
        }

        .speak-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: 999px;
          border: 1px solid rgba(148, 163, 184, 0.25);
          background: rgba(30, 41, 59, 0.7);
          color: #e2e8f0;
          font-size: 12px;
          cursor: pointer;
        }

        .question-preview {
          padding-bottom: 10px;
          margin-bottom: 10px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .question-preview span {
          font-size: 11px;
          color: #64748b;
        }

        .question-preview p {
          margin-top: 3px;
          font-size: 14px;
          color: #cbd5e1;
        }

        .response-body {
          font-size: 15px;
          line-height: 1.65;
          color: #f8fafc;
          white-space: pre-wrap;
        }

        .toast-notice {
          position: fixed;
          top: 78px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 60;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 10px 16px;
          border-radius: 999px;
          border: 1px solid rgba(96, 165, 250, 0.35);
          background: rgba(15, 23, 42, 0.95);
          color: #e0f2fe;
          font-size: 13px;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
        }

        .toast-notice button {
          background: none;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          display: inline-flex;
        }

        .prompt-dock {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 15;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 12px 16px 18px;
          background: linear-gradient(
            to top,
            #060913 65%,
            rgba(6, 9, 19, 0)
          );
        }

        .attachment-strip {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          width: 100%;
          max-width: 680px;
          margin-bottom: 8px;
        }

        .attachment-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          border-radius: 999px;
          background: rgba(30, 41, 59, 0.9);
          border: 1px solid rgba(96, 165, 250, 0.3);
          font-size: 12px;
          color: #e2e8f0;
        }

        .attachment-chip button {
          background: none;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          font-size: 14px;
        }

        .prompt-box {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 100%;
          max-width: 680px;
          padding: 8px 10px;
          border-radius: 999px;
          border: 1px solid rgba(148, 163, 184, 0.22);
          background: rgba(15, 23, 42, 0.9);
          backdrop-filter: blur(16px);
          box-shadow: 0 12px 35px rgba(0, 0, 0, 0.45);
        }

        .prompt-box input {
          flex: 1;
          min-width: 0;
          border: none;
          background: transparent;
          color: #f8fafc;
          font-size: 15px;
          outline: none;
        }

        .prompt-box input::placeholder {
          color: #64748b;
        }

        .dock-icon,
        .send-btn,
        .voice-mode-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: none;
          cursor: pointer;
          flex-shrink: 0;
        }

        .dock-icon {
          color: #cbd5e1;
          background: rgba(30, 41, 59, 0.7);
        }

        .dock-icon.active-mic {
          background: #dc2626;
          color: #ffffff;
        }

        .send-btn {
          background: #3b82f6;
          color: #ffffff;
        }

        .voice-mode-btn {
          background: rgba(30, 41, 59, 0.7);
          color: #93c5fd;
        }

        .voice-mode-btn.voice-active {
          background: #2563eb;
          color: #ffffff;
        }

        .dock-caption {
          margin-top: 8px;
          font-size: 11px;
          color: #64748b;
          text-align: center;
        }

        .backdrop {
          position: fixed;
          inset: 0;
          z-index: 30;
          background: rgba(2, 6, 23, 0.7);
          backdrop-filter: blur(6px);
        }

        .studios-drawer-wrapper {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          z-index: 40;
          width: 100%;
          max-width: 440px;
        }

        .sheet {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          z-index: 40;
          width: 100%;
          max-width: 380px;
          padding: 20px;
          border-left: 1px solid rgba(255, 255, 255, 0.08);
          background: #0b1020;
          display: flex;
          flex-direction: column;
          gap: 14px;
          overflow-y: auto;
        }

        .drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .sheet-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 17px;
          font-weight: 700;
        }

        .sheet-description {
          font-size: 13px;
          color: #94a3b8;
        }

        .drawer-list {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .drawer-item {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 12px 14px;
          border-radius: 12px;
          border: 1px solid transparent;
          background: rgba(15, 23, 42, 0.7);
          color: #e2e8f0;
          font-size: 14px;
          cursor: pointer;
          text-align: left;
        }

        .drawer-item:hover {
          border-color: rgba(96, 165, 250, 0.3);
        }

        .drawer-item .item-label {
          flex: 1;
        }

        .drawer-item.danger {
          color: #f87171;
        }
      `}</style>
    </main>
  );
}
