"use client";

import React, { useState, useRef, useEffect } from "react";
import AuthorControls, { AuthorTheme } from "./AuthorControls";
import AuthorPreviewEditor, {
  ManuscriptProject,
  ChapterItem,
} from "./AuthorPreviewEditor";

interface AuthorCentreProps {
  onBack?: () => void;
}

const UI_LANGUAGES = [
  { code: "EN", label: "English", speechLang: "en-US" },
  { code: "SW", label: "Kiswahili", speechLang: "sw-KE" },
  { code: "LG", label: "Luganda", speechLang: "en-UG" },
  { code: "FR", label: "Français", speechLang: "fr-FR" },
  { code: "ES", label: "Español", speechLang: "es-ES" },
  { code: "AR", label: "العربية (RTL)", speechLang: "ar-SA" },
];

export default function AuthorCentre({ onBack }: AuthorCentreProps) {
  // Header, Theme & View State
  const [darkMode, setDarkMode] = useState(true);
  const [uiLang, setUiLang] = useState(UI_LANGUAGES[0]);
  const [activeView, setActiveView] = useState<"setup" | "editor">("setup");

  // Prompt Box, Attachments & Voice State (Image 1)
  const [prompt, setPrompt] = useState("");
  const [showPlusMenu, setShowPlusMenu] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState<string[]>([]);
  const [draftStatus, setDraftStatus] = useState("✓ Draft saved • 100% Author-Owned");
  const [isListening, setIsListening] = useState(false);
  const [voiceOutputEnabled, setVoiceOutputEnabled] = useState(true);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // AuthorControls State
  const [selectedCategory, setSelectedCategory] = useState("Novel / Book");
  const [selectedStructure, setSelectedStructure] = useState("3-Act Story Outline");
  const [genreTone, setGenreTone] = useState("Adventure • Evocative");
  const [autoGenerateCover, setAutoGenerateCover] = useState(true);
  const [targetLanguage, setTargetLanguage] = useState("English • Kiswahili • Luganda");
  const [targetLength, setTargetLength] = useState("Novel (~50,000 words)");

  // Library & Active Manuscript State (Image 2)
  const [library, setLibrary] = useState<ManuscriptProject[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  const activeProject =
    library.find((p) => p.id === activeProjectId) || library[0] || null;
  const isRTL = uiLang.code === "AR";

  useEffect(() => {
    if (!prompt.trim()) return;
    setDraftStatus("Saving draft...");
    const timer = setTimeout(() => {
      setDraftStatus("✓ Draft saved • 100% Author-Owned");
    }, 500);
    return () => clearTimeout(timer);
  }, [prompt]);

  const speakFeedback = (text: string) => {
    if (!voiceOutputEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = uiLang.speechLang;
    window.speechSynthesis.speak(utterance);
  };

  const handleAttachmentChoice = (source: "Camera" | "Reference Images" | "Research Files") => {
    setShowPlusMenu(false);
    if (source === "Camera") {
      setAttachedFiles((prev) => [...prev, `Camera_Note_${prev.length + 1}.jpg`]);
    } else if (fileInputRef.current) {
      fileInputRef.current.accept = source === "Reference Images" ? "image/*" : "*/*";
      fileInputRef.current.click();
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const names = Array.from(files).map((f) => f.name);
    setAttachedFiles((prev) => [...prev, ...names]);
    e.target.value = "";
  };

  const handleOptimizeIdea = () => {
    const base = prompt.trim() || `Write an inspiring ${selectedCategory.toLowerCase()}`;
    setPrompt(
      `${base} structured as a ${selectedStructure}, written with a ${genreTone.toLowerCase()} tone in ${targetLanguage} (${targetLength}).`
    );
  };

  const toggleVoiceInput = () => {
    if (typeof window === "undefined") return;
    const SpeechRecognition =
      (
        window as unknown as {
          SpeechRecognition?: new () => SpeechRecognition;
          webkitSpeechRecognition?: new () => SpeechRecognition;
        }
      ).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognition })
        .webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setIsListening(true);
      setTimeout(() => {
        setPrompt((prev) =>
          prev
            ? `${prev} set along the shores of Lake Victoria`
            : "An adventurous historical novel set across East Africa exploring ancient trade routes."
        );
        setIsListening(false);
      }, 1100);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = uiLang.speechLang;
    recognition.interimResults = false;
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript;
      setPrompt((prev) => (prev ? `${prev} ${transcript}` : transcript));
    };
    recognition.start();
  };

  const buildInitialChapters = (ideaText: string): ChapterItem[] => {
    const isScript = selectedCategory === "Movie Script";
    const isFunctional =
      selectedCategory === "Functional Writing" ||
      selectedCategory === "Commercial Writing";

    if (isScript) {
      return [
        {
          id: "1",
          title: "Scene 1: Opening Sequence",
          content: ideaText
            ? `[EXT. OPENING LOCATION - DAY]\n\n${ideaText}`
            : "[EXT. OPENING LOCATION - DAY]\n\nThe camera pans across the horizon as the story begins...",
          status: "Active",
        },
        { id: "2", title: "Scene 2: The Turning Point", content: "", status: "Outline" },
      ];
    }

    if (isFunctional) {
      return [
        {
          id: "1",
          title: "Section 1: Executive Overview",
          content: ideaText || "Prepared using NOVA AI Author Centre.",
          status: "Active",
        },
        { id: "2", title: "Section 2: Core Details & Proposal", content: "", status: "Draft" },
      ];
    }

    return [
      {
        id: "1",
        title: "Chapter 1: The Beginning",
        content: ideaText || "",
        status: "Active",
      },
      { id: "2", title: "Chapter 2: Rising Horizon", content: "", status: "Draft" },
      { id: "3", title: "Chapter 3: Hidden Echoes", content: "", status: "Outline" },
    ];
  };

  const handleStartWriting = () => {
    const cleanTitle =
      prompt.trim().split(".")[0].slice(0, 36) || `Untitled ${selectedCategory}`;

    const newProject: ManuscriptProject = {
      id: Date.now().toString(),
      title: cleanTitle,
      author: "NOVA Author",
      category: selectedCategory,
      structure: selectedStructure,
      genreTone,
      targetLanguage,
      targetLength,
      autoGenerateCover,
      coverStyleIndex: 0,
      chapters: buildInitialChapters(prompt.trim()),
      charactersNote: "",
      locationsNote: "",
      snapshots: [
        {
          id: "init",
          label: "Initial Outline Created",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ],
    };

    setLibrary((prev) => [newProject, ...prev]);
    setActiveProjectId(newProject.id);
    setPrompt("");
    setActiveView("editor");
    speakFeedback("Your Author Centre workspace is ready.");
  };

  const handleUpdateProject = (updated: ManuscriptProject) => {
    setLibrary((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const theme: AuthorTheme = darkMode
    ? {
        bg: "#080b14",
        surface: "#101625",
        surfaceAlt: "#1e293b",
        border: "#1f2937",
        borderStrong: "#334155",
        text: "#f8fafc",
        muted: "#94a3b8",
      }
    : {
        bg: "#f1f5f9",
        surface: "#ffffff",
        surfaceAlt: "#e2e8f0",
        border: "#cbd5e1",
        borderStrong: "#94a3b8",
        text: "#0f172a",
        muted: "#475569",
      };

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      style={{
        minHeight: "100%",
        backgroundColor: theme.bg,
        color: theme.text,
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "16px",
        borderRadius: 16,
      }}
    >
      <input
        ref={fileInputRef}
        type="file"
        multiple
        style={{ display: "none" }}
        onChange={handleFileUpload}
      />

      {/* Top Studio Header */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 18,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              style={{
                backgroundColor: theme.surface,
                color: theme.text,
                border: `1px solid ${theme.borderStrong}`,
                borderRadius: 10,
                padding: "7px 12px",
                cursor: "pointer",
                fontSize: 13,
              }}
            >
              ← Back
            </button>
          )}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#10b981" }}>
                NOVA AI
              </span>
              <span style={{ color: theme.muted }}>/</span>
              <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>Author Centre</h2>
            </div>
            <p style={{ margin: "2px 0 0", fontSize: 11, color: theme.muted }}>
              CREATIVE STUDIO • WRITING SUITE
            </p>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <select
            aria-label="Interface & Voice Language"
            value={uiLang.code}
            onChange={(e) => {
              const found = UI_LANGUAGES.find((l) => l.code === e.target.value);
              if (found) setUiLang(found);
            }}
            style={{
              backgroundColor: theme.surface,
              color: theme.text,
              border: `1px solid ${theme.borderStrong}`,
              borderRadius: 10,
              padding: "7px 10px",
              fontSize: 13,
            }}
          >
            {UI_LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                🌐 {l.code}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            style={{
              backgroundColor: theme.surface,
              color: theme.text,
              border: `1px solid ${theme.borderStrong}`,
              borderRadius: 10,
              padding: "7px 11px",
              cursor: "pointer",
              fontSize: 13,
            }}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {library.length > 0 && (
            <button
              type="button"
              onClick={() =>
                setActiveView((prev) => (prev === "setup" ? "editor" : "setup"))
              }
              style={{
                backgroundColor: "#10b981",
                color: "#ffffff",
                border: "none",
                borderRadius: 10,
                padding: "7px 14px",
                fontWeight: 600,
                fontSize: 12,
                cursor: "pointer",
              }}
            >
              {activeView === "setup"
                ? `📚 My Library (${library.length})`
                : "+ New Manuscript"}
            </button>
          )}
        </div>
      </header>

      {/* VIEW 1: Main Author Centre Setup Dashboard (Image 1) */}
      {activeView === "setup" ? (
        <section
          style={{
            backgroundColor: theme.surface,
            border: `1px solid ${theme.border}`,
            borderRadius: 16,
            padding: 16,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {/* AI Writing Prompt Box */}
          <div
            style={{
              backgroundColor: theme.bg,
              border: `1px solid ${theme.borderStrong}`,
              borderRadius: 14,
              padding: 14,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <span style={{ fontSize: 12, fontWeight: 700 }}>AI Writing Prompt Box</span>
              <span style={{ fontSize: 11, color: "#10b981" }}>{draftStatus}</span>
            </div>

            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="What would you like to write today? Describe your book, script, functional document, or commercial copy..."
              style={{
                width: "100%",
                backgroundColor: "transparent",
                border: "none",
                color: theme.text,
                fontSize: 14,
                resize: "none",
                outline: "none",
              }}
            />

            {attachedFiles.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
                {attachedFiles.map((file, idx) => (
                  <span
                    key={idx}
                    style={{
                      backgroundColor: theme.surfaceAlt,
                      borderRadius: 999,
                      padding: "3px 9px",
                      fontSize: 11,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    📎 {file}
                    <button
                      type="button"
                      onClick={() =>
                        setAttachedFiles((prev) => prev.filter((_, i) => i !== idx))
                      }
                      style={{
                        background: "none",
                        border: "none",
                        color: theme.muted,
                        cursor: "pointer",
                      }}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* Prompt Toolbar: (+) Menu, Optimize Idea, Voice Input, Voice Output, Start Writing */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderTop: `1px solid ${theme.border}`,
                paddingTop: 10,
                flexWrap: "wrap",
                gap: 8,
              }}
            >
              <div style={{ position: "relative" }}>
                <button
                  type="button"
                  onClick={() => setShowPlusMenu((prev) => !prev)}
                  title="Camera, Reference Images, Research Files"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: "50%",
                    border: `1px solid ${theme.borderStrong}`,
                    backgroundColor: theme.surfaceAlt,
                    color: theme.text,
                    fontSize: 18,
                    cursor: "pointer",
                  }}
                >
                  +
                </button>

                {showPlusMenu && (
                  <div
                    style={{
                      position: "absolute",
                      bottom: 42,
                      left: isRTL ? "auto" : 0,
                      right: isRTL ? 0 : "auto",
                      backgroundColor: theme.surface,
                      border: `1px solid ${theme.borderStrong}`,
                      borderRadius: 12,
                      padding: 6,
                      display: "flex",
                      flexDirection: "column",
                      gap: 4,
                      minWidth: 165,
                      zIndex: 20,
                      boxShadow: "0 10px 25px rgba(0,0,0,0.35)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleAttachmentChoice("Camera")}
                      style={{
                        background: "transparent",
                        border: "none",
                        color: theme.text,
                        textAlign: "left",
                        padding: "7px 10px",
                        borderRadius: 8,
                        cursor: "pointer",
                        fontSize: 13,
                      }}
                    >
                      📷 Camera
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAttachmentChoice("Reference Images")}
                      style={{
                        background: "transparent",
                        border: "none",
                        color: theme.text,
                        textAlign: "left",
                        padding: "7px 10px",
                        borderRadius: 8,
                        cursor: "pointer",
                        fontSize: 13,
                      }}
                    >
                      🖼️ Reference Images
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAttachmentChoice("Research Files")}
                      style={{
                        background: "transparent",
                        border: "none",
                        color: theme.text,
                        textAlign: "left",
                        padding: "7px 10px",
                        borderRadius: 8,
                        cursor: "pointer",
                        fontSize: 13,
                      }}
                    >
                      📁 Research Files
                    </button>
                  </div>
                )}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <button
                  type="button"
                  onClick={handleOptimizeIdea}
                  style={{
                    backgroundColor: theme.surfaceAlt,
                    color: theme.text,
                    border: `1px solid ${theme.borderStrong}`,
                    borderRadius: 9,
                    padding: "6px 10px",
                    fontSize: 12,
                    cursor: "pointer",
                  }}
                >
                  ✨ Optimize Idea
                </button>

                <button
                  type="button"
                  onClick={toggleVoiceInput}
                  title="Voice Dictation"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: "50%",
                    border: `1px solid ${theme.borderStrong}`,
                    backgroundColor: isListening ? "#dc2626" : theme.surfaceAlt,
                    color: "#ffffff",
                    fontSize: 15,
                    cursor: "pointer",
                  }}
                >
                  🎙️
                </button>

                <button
                  type="button"
                  onClick={() => setVoiceOutputEnabled((prev) => !prev)}
                  title="Read Aloud Output"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: "50%",
                    border: `1px solid ${theme.borderStrong}`,
                    backgroundColor: voiceOutputEnabled ? "#10b981" : theme.surfaceAlt,
                    color: "#ffffff",
                    fontSize: 15,
                    cursor: "pointer",
                  }}
                >
                  {voiceOutputEnabled ? "🔊" : "🔇"}
                </button>

                <button
                  type="button"
                  onClick={handleStartWriting}
                  style={{
                    backgroundColor: "#10b981",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: 10,
                    padding: "8px 16px",
                    fontWeight: 600,
                    fontSize: 13,
                    cursor: "pointer",
                  }}
                >
                  Start Writing →
                </button>
              </div>
            </div>
          </div>

          {/* Setup Controls & Templates (Image 1) */}
          <AuthorControls
            theme={theme}
            darkMode={darkMode}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedStructure={selectedStructure}
            setSelectedStructure={setSelectedStructure}
            genreTone={genreTone}
            setGenreTone={setGenreTone}
            autoGenerateCover={autoGenerateCover}
            setAutoGenerateCover={setAutoGenerateCover}
            targetLanguage={targetLanguage}
            setTargetLanguage={setTargetLanguage}
            targetLength={targetLength}
            setTargetLength={setTargetLength}
          />
        </section>
      ) : (
        /* VIEW 2: 3-Column Preview & Writing Room (Image 2) */
        activeProject && (
          <AuthorPreviewEditor
            theme={theme}
            project={activeProject}
            onUpdateProject={handleUpdateProject}
            onBackToSetup={() => setActiveView("setup")}
          />
        )
      )}
    </div>
  );
}
