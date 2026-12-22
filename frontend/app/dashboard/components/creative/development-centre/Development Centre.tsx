"use client";

import React, { useState, useRef, useEffect } from "react";
import BuilderControls, { BuildCategory, BuilderTheme } from "./BuilderControls";
import LiveAppPreview, { BuiltProject } from "./LiveAppPreview";

interface DevelopmentCentreProps {
  onBack?: () => void;
}

const UI_LANGUAGES = [
  { code: "EN", label: "English", speechLang: "en-US" },
  { code: "FR", label: "Français", speechLang: "fr-FR" },
  { code: "SW", label: "Kiswahili", speechLang: "sw-KE" },
  { code: "ES", label: "Español", speechLang: "es-ES" },
  { code: "AR", label: "العربية (RTL)", speechLang: "ar-SA" },
];

export default function DevelopmentCentre({ onBack }: DevelopmentCentreProps) {
  // Header, Language & Theme State
  const [darkMode, setDarkMode] = useState(true);
  const [uiLang, setUiLang] = useState(UI_LANGUAGES[0]);
  const [activeView, setActiveView] = useState<"builder" | "preview">("builder");

  // Prompt, Attachments & Voice State
  const [prompt, setPrompt] = useState("");
  const [showPlusMenu, setShowPlusMenu] = useState(false);
  const [attachedItems, setAttachedItems] = useState<string[]>([]);
  const [draftStatus, setDraftStatus] = useState("100% Client-Owned Code");
  const [isListening, setIsListening] = useState(false);
  const [voiceOutputEnabled, setVoiceOutputEnabled] = useState(true);
  const [isBuilding, setIsBuilding] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Builder Controls State
  const [selectedCategory, setSelectedCategory] = useState<BuildCategory>("Apps");
  const [selectedTemplate, setSelectedTemplate] = useState<string>("Dashboard");
  const [accentColor, setAccentColor] = useState<string>("#3b82f6");
  const [includeBackend, setIncludeBackend] = useState<boolean>(true);
  const [selectedMusic, setSelectedMusic] = useState<string>("Retro 8-Bit Arcade");
  const [selectedTechStack, setSelectedTechStack] = useState<string>("Next.js / TypeScript");
  const [selectedAppLocale, setSelectedAppLocale] = useState<string>(
    "English • UGX / KES / USD & Mobile Money"
  );

  // Stored Builds & Active Preview State
  const [projects, setProjects] = useState<BuiltProject[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  const activeProject = projects.find((p) => p.id === activeProjectId) || projects[0] || null;
  const isRTL = uiLang.code === "AR";

  useEffect(() => {
    if (!prompt.trim()) return;
    setDraftStatus("Saving draft...");
    const timer = setTimeout(() => {
      setDraftStatus("✓ Draft saved • 100% Client-Owned Code");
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

  const handleAttachmentChoice = (source: "Camera" | "Photos" | "Files") => {
    setShowPlusMenu(false);
    if (source === "Camera") {
      setAttachedItems((prev) => [...prev, `Camera_Snap_${prev.length + 1}.jpg`]);
    } else if (fileInputRef.current) {
      fileInputRef.current.accept = source === "Photos" ? "image/*" : "*/*";
      fileInputRef.current.click();
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const names = Array.from(files).map((f) => f.name);
    setAttachedItems((prev) => [...prev, ...names]);
    e.target.value = "";
  };

  const handleOptimizePrompt = () => {
    const base = prompt.trim() || `Build a modern ${selectedCategory.toLowerCase()}`;
    setPrompt(
      `${base} using the ${selectedTemplate} template, ${
        includeBackend ? "Supabase auth & database, " : ""
      }localized for ${selectedAppLocale}.`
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
            ? `${prev} with mobile money checkout`
            : "Build an app with clean dashboard cards and user login"
        );
        setIsListening(false);
      }, 1200);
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

  const handleBuildProject = () => {
    if (!prompt.trim() && attachedItems.length === 0) return;
    setIsBuilding(true);

    setTimeout(() => {
      const projectTitle =
        prompt.trim().slice(0, 30) || `${selectedCategory} (${selectedTemplate})`;
      const newProject: BuiltProject = {
        id: Date.now().toString(),
        name: projectTitle,
        category: selectedCategory,
        template: selectedTemplate,
        techStack: selectedTechStack,
        appLocale: selectedAppLocale,
        includeBackend,
        music: selectedCategory === "Games" ? selectedMusic : undefined,
        promptHistory: [
          prompt.trim() || `Built ${selectedCategory} using ${selectedTemplate} template`,
        ],
        accentColor,
        createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setProjects((prev) => [newProject, ...prev]);
      setActiveProjectId(newProject.id);
      setIsBuilding(false);
      setPrompt("");
      // Automatically switch to Live App Preview once built
      setActiveView("preview");
      speakFeedback(`Your ${selectedCategory} is built and ready in preview.`);
    }, 700);
  };

  const handleApplyPreviewEdit = (editInstruction: string) => {
    if (!activeProject) return;
    setProjects((prev) =>
      prev.map((proj) =>
        proj.id === activeProject.id
          ? { ...proj, promptHistory: [...proj.promptHistory, editInstruction] }
          : proj
      )
    );
    speakFeedback("Updated in preview.");
  };

  const handleUndoEdit = () => {
    if (!activeProject || activeProject.promptHistory.length <= 1) return;
    setProjects((prev) =>
      prev.map((proj) =>
        proj.id === activeProject.id
          ? { ...proj, promptHistory: proj.promptHistory.slice(0, -1) }
          : proj
      )
    );
  };

  const handleExportProject = () => {
    if (!activeProject) return;
    const blob = new Blob([JSON.stringify(activeProject, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeProject.name.replace(/\s+/g, "_").toLowerCase()}_nova.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const theme: BuilderTheme = darkMode
    ? {
        bg: "#0b1120",
        surface: "#111827",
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

      {/* Top Header */}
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
            <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>
              Development Centre
            </h2>
            <p style={{ margin: "2px 0 0", fontSize: 12, color: theme.muted }}>
              Build apps, websites, games, software & more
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

          {/* Show Preview switcher only after at least one app is built */}
          {projects.length > 0 && (
            <div
              style={{
                display: "flex",
                backgroundColor: theme.surface,
                padding: 3,
                borderRadius: 10,
                border: `1px solid ${theme.borderStrong}`,
              }}
            >
              <button
                type="button"
                onClick={() => setActiveView("builder")}
                style={{
                  backgroundColor: activeView === "builder" ? "#3b82f6" : "transparent",
                  color: activeView === "builder" ? "#ffffff" : theme.muted,
                  border: "none",
                  padding: "5px 12px",
                  borderRadius: 8,
                  cursor: "pointer",
                  fontWeight: 600,
                  fontSize: 12,
                }}
              >
                + New Build
              </button>
              <button
                type="button"
                onClick={() => setActiveView("preview")}
                style={{
                  backgroundColor: activeView === "preview" ? "#3b82f6" : "transparent",
                  color: activeView === "preview" ? "#ffffff" : theme.muted,
                  border: "none",
                  padding: "5px 12px",
                  borderRadius: 8,
                  cursor: "pointer",
                  fontWeight: 600,
                  fontSize: 12,
                }}
              >
                App Preview ({projects.length})
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Step 1: Builder Setup View (Shown until built) */}
      {activeView === "builder" ? (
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
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 700, color: "#3b82f6" }}>
              BUILDER WORKSPACE
            </span>
            <span style={{ fontSize: 11, color: "#10b981" }}>{draftStatus}</span>
          </div>

          {/* Prompt Input Box */}
          <div
            style={{
              backgroundColor: theme.bg,
              border: `1px solid ${theme.borderStrong}`,
              borderRadius: 14,
              padding: 12,
            }}
          >
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={`Describe the ${selectedCategory.toLowerCase()} you want to build...`}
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

            {attachedItems.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
                {attachedItems.map((item, idx) => (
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
                    📎 {item}
                    <button
                      type="button"
                      onClick={() =>
                        setAttachedItems((prev) => prev.filter((_, i) => i !== idx))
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

            {/* Prompt Toolbar: (+) Menu, Optimize, Voice Input, Voice Output, Build */}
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
                  title="Camera, Photos, Files"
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
                      minWidth: 145,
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
                      onClick={() => handleAttachmentChoice("Photos")}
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
                      🖼️ Photos
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAttachmentChoice("Files")}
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
                      📁 Files
                    </button>
                  </div>
                )}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <button
                  type="button"
                  onClick={handleOptimizePrompt}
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
                  ✨ Optimize
                </button>

                <button
                  type="button"
                  onClick={toggleVoiceInput}
                  title="Voice Input"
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
                  title="Voice Output"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: "50%",
                    border: `1px solid ${theme.borderStrong}`,
                    backgroundColor: voiceOutputEnabled ? "#2563eb" : theme.surfaceAlt,
                    color: "#ffffff",
                    fontSize: 15,
                    cursor: "pointer",
                  }}
                >
                  {voiceOutputEnabled ? "🔊" : "🔇"}
                </button>

                <button
                  type="button"
                  onClick={handleBuildProject}
                  disabled={isBuilding}
                  style={{
                    backgroundColor: "#3b82f6",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: 10,
                    padding: "8px 16px",
                    fontWeight: 600,
                    fontSize: 13,
                    cursor: "pointer",
                  }}
                >
                  {isBuilding ? "Building..." : "Build →"}
                </button>
              </div>
            </div>
          </div>

          {/* Modular Builder Controls (Categories, 4 Templates/Category, Music, Stack, Currency) */}
          <BuilderControls
            theme={theme}
            darkMode={darkMode}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedTemplate={selectedTemplate}
            setSelectedTemplate={setSelectedTemplate}
            accentColor={accentColor}
            setAccentColor={setAccentColor}
            includeBackend={includeBackend}
            setIncludeBackend={setIncludeBackend}
            selectedMusic={selectedMusic}
            setSelectedMusic={setSelectedMusic}
            selectedTechStack={selectedTechStack}
            setSelectedTechStack={setSelectedTechStack}
            selectedAppLocale={selectedAppLocale}
            setSelectedAppLocale={setSelectedAppLocale}
            onUploadSupportFiles={() => handleAttachmentChoice("Files")}
          />
        </section>
      ) : (
        /* Step 2: Live App Preview & Continuous Editor (Appears automatically after building) */
        <LiveAppPreview
          theme={theme}
          projects={projects}
          activeProject={activeProject}
          onSelectProject={(id) => setActiveProjectId(id)}
          onApplyPreviewEdit={handleApplyPreviewEdit}
          onUndoEdit={handleUndoEdit}
          onExportProject={handleExportProject}
        />
      )}
    </div>
  );
}
