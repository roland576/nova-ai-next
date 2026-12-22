"use client";

import React, { useState } from "react";
import { AuthorTheme } from "./AuthorControls";

export type PaperTheme = "dark" | "sepia" | "light";

export interface ChapterItem {
  id: string;
  title: string;
  content: string;
  status: "Active" | "Draft" | "Outline";
}

export interface SnapshotItem {
  id: string;
  label: string;
  time: string;
}

export interface ManuscriptProject {
  id: string;
  title: string;
  author: string;
  category: string;
  structure: string;
  genreTone: string;
  targetLanguage: string;
  targetLength: string;
  autoGenerateCover: boolean;
  coverStyleIndex: number;
  chapters: ChapterItem[];
  charactersNote: string;
  locationsNote: string;
  snapshots: SnapshotItem[];
}

interface AuthorPreviewEditorProps {
  theme: AuthorTheme;
  project: ManuscriptProject;
  onUpdateProject: (updated: ManuscriptProject) => void;
  onBackToSetup: () => void;
}

const COVER_STYLES = [
  {
    bg: "linear-gradient(135deg, #065f46 0%, #d97706 100%)",
    label: "Savannah Gold & Emerald",
  },
  {
    bg: "linear-gradient(135deg, #1e1b4b 0%, #0284c7 100%)",
    label: "Midnight Rift Horizon",
  },
  {
    bg: "linear-gradient(135deg, #7c2d12 0%, #b45309 100%)",
    label: "Terracotta Heritage Edition",
  },
];

export default function AuthorPreviewEditor({
  theme,
  project,
  onUpdateProject,
  onBackToSetup,
}: AuthorPreviewEditorProps) {
  const [paperTheme, setPaperTheme] = useState<PaperTheme>("sepia");
  const [focusMode, setFocusMode] = useState(false);
  const [leftTab, setLeftTab] = useState<"chapters" | "bible">("chapters");
  const [activeChapterId, setActiveChapterId] = useState<string>(
    project.chapters[0]?.id || "1"
  );
  const [aiPrompt, setAiPrompt] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [exportFormat, setExportFormat] = useState<"PDF" | "EPUB" | "DOCX">("PDF");

  const activeChapter =
    project.chapters.find((c) => c.id === activeChapterId) || project.chapters[0];

  const totalWords = project.chapters.reduce((sum, ch) => {
    return sum + ch.content.trim().split(/\s+/).filter(Boolean).length;
  }, 0);

  const chapterWords = activeChapter
    ? activeChapter.content.trim().split(/\s+/).filter(Boolean).length
    : 0;

  const paperStyles: Record<
    PaperTheme,
    { bg: string; text: string; border: string }
  > = {
    dark: { bg: "#0f172a", text: "#f1f5f9", border: "#334155" },
    sepia: { bg: "#f6efe2", text: "#1e1b18", border: "#d6c7b2" },
    light: { bg: "#ffffff", text: "#0f172a", border: "#cbd5e1" },
  };

  const currentPaper = paperStyles[paperTheme];
  const currentCover = COVER_STYLES[project.coverStyleIndex % COVER_STYLES.length];

  const handleChapterContentChange = (value: string) => {
    const updatedChapters = project.chapters.map((ch) =>
      ch.id === activeChapter.id ? { ...ch, content: value, status: "Active" as const } : ch
    );
    onUpdateProject({ ...project, chapters: updatedChapters });
  };

  const handleChapterTitleChange = (value: string) => {
    const updatedChapters = project.chapters.map((ch) =>
      ch.id === activeChapter.id ? { ...ch, title: value } : ch
    );
    onUpdateProject({ ...project, chapters: updatedChapters });
  };

  const handleAddChapter = () => {
    const nextNum = project.chapters.length + 1;
    const newCh: ChapterItem = {
      id: Date.now().toString(),
      title:
        project.category === "Movie Script"
          ? `Scene ${nextNum}`
          : `Chapter ${nextNum}`,
      content: "",
      status: "Draft",
    };
    onUpdateProject({ ...project, chapters: [...project.chapters, newCh] });
    setActiveChapterId(newCh.id);
  };

  const handleAIAction = (actionType: string) => {
    const instruction = aiPrompt.trim() || actionType;
    const addition =
      actionType === "Polish Grammar"
        ? "\n[Polished for clarity, rhythm, and natural pacing.]"
        : actionType === "Translate"
        ? `\n[Translated excerpt prepared for ${project.targetLanguage}.]`
        : `\n\n(${instruction}) The journey unfolded with vivid detail across ${
            project.locationsNote || "the horizon"
          }, as ${project.charactersNote || "the protagonist"} stepped forward with renewed purpose.`;

    handleChapterContentChange(
      activeChapter.content
        ? `${activeChapter.content}${addition}`
        : addition.trim()
    );
    setAiPrompt("");
  };

  const handleReadAloud = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      activeChapter.content || activeChapter.title
    );
    window.speechSynthesis.speak(utterance);
  };

  const handleVoiceDictation = () => {
    setIsListening(true);
    setTimeout(() => {
      handleChapterContentChange(
        `${activeChapter.content} A gentle breeze swept across the valley as the next chapter began.`
      );
      setIsListening(false);
    }, 1000);
  };

  const handleSaveSnapshot = () => {
    const snap: SnapshotItem = {
      id: Date.now().toString(),
      label: `${activeChapter.title.slice(0, 18)} (${chapterWords}w)`,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    onUpdateProject({
      ...project,
      snapshots: [snap, ...project.snapshots],
    });
  };

  const handleRegenerateCover = () => {
    onUpdateProject({
      ...project,
      coverStyleIndex: project.coverStyleIndex + 1,
    });
  };

  const handleExportBook = () => {
    const header = `${project.title.toUpperCase()}\nBy ${project.author}\nFormat: ${project.category} (${exportFormat}) | Language: ${project.targetLanguage}\n${"=".repeat(48)}\n\n`;
    const body = project.chapters
      .map((c) => `${c.title}\n${"-".repeat(c.title.length)}\n${c.content}\n`)
      .join("\n");

    const blob = new Blob([header + body], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${project.title.replace(/\s+/g, "_").toLowerCase()}_${exportFormat.toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {/* Top Studio Bar */}
      <div
        style={{
          backgroundColor: theme.surface,
          border: `1px solid ${theme.border}`,
          borderRadius: 14,
          padding: "10px 14px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            type="button"
            onClick={onBackToSetup}
            style={{
              backgroundColor: theme.bg,
              color: theme.text,
              border: `1px solid ${theme.borderStrong}`,
              borderRadius: 8,
              padding: "6px 10px",
              fontSize: 12,
              cursor: "pointer",
            }}
          >
            ← Setup
          </button>
          <div>
            <input
              value={project.title}
              onChange={(e) => onUpdateProject({ ...project, title: e.target.value })}
              style={{
                backgroundColor: "transparent",
                border: "none",
                color: theme.text,
                fontWeight: 700,
                fontSize: 15,
                outline: "none",
              }}
            />
            <div style={{ fontSize: 11, color: theme.muted }}>
              By {project.author} • {project.category}
            </div>
          </div>
        </div>

        {/* Word Count, Paper Swatches, Focus Mode & Export */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span
            style={{
              backgroundColor: theme.bg,
              border: `1px solid ${theme.borderStrong}`,
              borderRadius: 999,
              padding: "5px 12px",
              fontSize: 11,
              color: "#10b981",
              fontWeight: 600,
            }}
          >
            {totalWords} words • {Math.max(1, Math.ceil(totalWords / 250))} pgs
          </span>

          {/* Paper Theme Swatches (Dark, Sepia, Light) */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              backgroundColor: theme.bg,
              padding: "4px 8px",
              borderRadius: 8,
              border: `1px solid ${theme.borderStrong}`,
            }}
          >
            {(["dark", "sepia", "light"] as PaperTheme[]).map((mode) => (
              <button
                key={mode}
                type="button"
                title={`${mode} paper`}
                onClick={() => setPaperTheme(mode)}
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 4,
                  backgroundColor:
                    mode === "dark" ? "#0f172a" : mode === "sepia" ? "#f6efe2" : "#ffffff",
                  border:
                    paperTheme === mode ? "2px solid #10b981" : "1px solid #64748b",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setFocusMode((prev) => !prev)}
            style={{
              backgroundColor: focusMode ? "#10b981" : theme.bg,
              color: focusMode ? "#ffffff" : theme.text,
              border: `1px solid ${focusMode ? "#10b981" : theme.borderStrong}`,
              borderRadius: 8,
              padding: "6px 10px",
              fontSize: 12,
              cursor: "pointer",
            }}
          >
            {focusMode ? "Exit Focus" : "Focus Mode"}
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <select
              value={exportFormat}
              onChange={(e) => setExportFormat(e.target.value as "PDF" | "EPUB" | "DOCX")}
              style={{
                backgroundColor: theme.bg,
                color: theme.text,
                border: `1px solid ${theme.borderStrong}`,
                borderRadius: 8,
                padding: "6px 8px",
                fontSize: 12,
              }}
            >
              <option value="PDF">PDF</option>
              <option value="EPUB">EPUB</option>
              <option value="DOCX">DOCX</option>
            </select>
            <button
              type="button"
              onClick={handleExportBook}
              style={{
                backgroundColor: "#10b981",
                color: "#ffffff",
                border: "none",
                borderRadius: 8,
                padding: "6px 12px",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Export Book
            </button>
          </div>
        </div>
      </div>

      {/* Main 3-Column Studio Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: focusMode
            ? "1fr"
            : "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 14,
        }}
      >
        {/* LEFT COLUMN: Chapters & Story Bible */}
        {!focusMode && (
          <aside
            style={{
              backgroundColor: theme.surface,
              border: `1px solid ${theme.border}`,
              borderRadius: 14,
              padding: 12,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", gap: 6 }}>
              <button
                type="button"
                onClick={() => setLeftTab("chapters")}
                style={{
                  flex: 1,
                  backgroundColor: leftTab === "chapters" ? "#10b981" : theme.bg,
                  color: leftTab === "chapters" ? "#ffffff" : theme.text,
                  border: "none",
                  borderRadius: 8,
                  padding: "6px 8px",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Chapters ({project.chapters.length})
              </button>
              <button
                type="button"
                onClick={() => setLeftTab("bible")}
                style={{
                  flex: 1,
                  backgroundColor: leftTab === "bible" ? "#10b981" : theme.bg,
                  color: leftTab === "bible" ? "#ffffff" : theme.text,
                  border: "none",
                  borderRadius: 8,
                  padding: "6px 8px",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Story Bible
              </button>
            </div>

            {leftTab === "chapters" ? (
              <>
                <button
                  type="button"
                  onClick={handleAddChapter}
                  style={{
                    backgroundColor: theme.bg,
                    color: "#10b981",
                    border: "1px dashed #10b981",
                    borderRadius: 8,
                    padding: "7px 10px",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  + Add Chapter
                </button>

                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {project.chapters.map((ch) => {
                    const active = ch.id === activeChapter.id;
                    const words = ch.content.trim().split(/\s+/).filter(Boolean).length;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => setActiveChapterId(ch.id)}
                        style={{
                          backgroundColor: active ? "#064e3b" : theme.bg,
                          border: `1px solid ${active ? "#10b981" : theme.borderStrong}`,
                          borderRadius: 10,
                          padding: 9,
                          textAlign: "left",
                          color: active ? "#ffffff" : theme.text,
                          cursor: "pointer",
                        }}
                      >
                        <div style={{ fontSize: 12, fontWeight: 600 }}>{ch.title}</div>
                        <div style={{ fontSize: 11, opacity: 0.8, marginTop: 2 }}>
                          {words} words • {ch.status}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 600, color: "#10b981" }}>
                    Characters
                  </label>
                  <textarea
                    rows={3}
                    value={project.charactersNote}
                    onChange={(e) =>
                      onUpdateProject({ ...project, charactersNote: e.target.value })
                    }
                    placeholder="Key characters & traits..."
                    style={{
                      width: "100%",
                      marginTop: 4,
                      backgroundColor: theme.bg,
                      color: theme.text,
                      border: `1px solid ${theme.borderStrong}`,
                      borderRadius: 8,
                      padding: 8,
                      fontSize: 12,
                    }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 600, color: "#10b981" }}>
                    Locations & World Notes
                  </label>
                  <textarea
                    rows={3}
                    value={project.locationsNote}
                    onChange={(e) =>
                      onUpdateProject({ ...project, locationsNote: e.target.value })
                    }
                    placeholder="Settings, cities & lore..."
                    style={{
                      width: "100%",
                      marginTop: 4,
                      backgroundColor: theme.bg,
                      color: theme.text,
                      border: `1px solid ${theme.borderStrong}`,
                      borderRadius: 8,
                      padding: 8,
                      fontSize: 12,
                    }}
                  />
                </div>
              </div>
            )}
          </aside>
        )}

        {/* CENTER COLUMN: AI Co-Writer + Distraction-Free Writing Canvas */}
        <main
          style={{
            gridColumn: focusMode ? "span 1" : "span 2",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          {/* Floating AI Co-Writer Bar */}
          <div
            style={{
              backgroundColor: theme.surface,
              border: `1px solid ${theme.borderStrong}`,
              borderRadius: 12,
              padding: 10,
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAIAction("Continue Writing")}
                placeholder="Ask NOVA AI to write the next paragraph, describe a scene, or insert dialogue..."
                style={{
                  flex: 1,
                  backgroundColor: theme.bg,
                  color: theme.text,
                  border: `1px solid ${theme.borderStrong}`,
                  borderRadius: 8,
                  padding: "7px 10px",
                  fontSize: 12,
                }}
              />
              <button
                type="button"
                onClick={handleVoiceDictation}
                title="Voice Dictation"
                style={{
                  backgroundColor: isListening ? "#dc2626" : theme.bg,
                  color: theme.text,
                  border: `1px solid ${theme.borderStrong}`,
                  borderRadius: 8,
                  padding: "7px 10px",
                  fontSize: 12,
                  cursor: "pointer",
                }}
              >
                🎙️
              </button>
              <button
                type="button"
                onClick={handleReadAloud}
                title="Read Aloud"
                style={{
                  backgroundColor: theme.bg,
                  color: theme.text,
                  border: `1px solid ${theme.borderStrong}`,
                  borderRadius: 8,
                  padding: "7px 10px",
                  fontSize: 12,
                  cursor: "pointer",
                }}
              >
                🔊
              </button>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {[
                "✨ Continue Writing",
                "🪄 Expand Scene",
                "✍️ Polish Grammar",
                "🌐 Translate",
              ].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleAIAction(chip.replace(/^[^\w]+/, ""))}
                  style={{
                    backgroundColor: theme.bg,
                    color: theme.text,
                    border: `1px solid ${theme.borderStrong}`,
                    borderRadius: 999,
                    padding: "4px 10px",
                    fontSize: 11,
                    cursor: "pointer",
                  }}
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Paper Canvas */}
          <div
            style={{
              backgroundColor: currentPaper.bg,
              color: currentPaper.text,
              border: `1px solid ${currentPaper.border}`,
              borderRadius: 14,
              padding: "22px 24px",
              minHeight: 380,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <input
              type="text"
              value={activeChapter.title}
              onChange={(e) => handleChapterTitleChange(e.target.value)}
              style={{
                backgroundColor: "transparent",
                border: "none",
                color: currentPaper.text,
                fontFamily: "Georgia, serif",
                fontSize: 22,
                fontWeight: 700,
                outline: "none",
              }}
            />

            <textarea
              rows={14}
              value={activeChapter.content}
              onChange={(e) => handleChapterContentChange(e.target.value)}
              placeholder="Begin writing your chapter, script, or document..."
              style={{
                width: "100%",
                backgroundColor: "transparent",
                border: "none",
                color: currentPaper.text,
                fontFamily: "Georgia, serif",
                fontSize: 15,
                lineHeight: 1.8,
                resize: "vertical",
                outline: "none",
              }}
            />

            <div
              style={{
                borderTop: `1px solid ${currentPaper.border}`,
                paddingTop: 8,
                fontSize: 11,
                opacity: 0.75,
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>
                Editing {activeChapter.title} • {chapterWords} words
              </span>
              <span>Reading time: ~{Math.max(1, Math.ceil(chapterWords / 200))} min</span>
            </div>
          </div>
        </main>

        {/* RIGHT COLUMN: Book Cover & Publishing Studio */}
        {!focusMode && (
          <aside
            style={{
              backgroundColor: theme.surface,
              border: `1px solid ${theme.border}`,
              borderRadius: 14,
              padding: 12,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 700, color: "#10b981" }}>
              Book Cover & Publishing Studio
            </div>

            {/* Book Cover Card */}
            <div
              style={{
                background: currentCover.bg,
                borderRadius: 12,
                padding: 16,
                minHeight: 170,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                color: "#ffffff",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
              }}
            >
              <div style={{ fontSize: 10, letterSpacing: 1.5, opacity: 0.85 }}>
                NOVA EDITION
              </div>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 17, fontWeight: 700 }}>
                {project.title}
              </div>
              <div style={{ fontSize: 11, opacity: 0.9 }}>By {project.author}</div>
            </div>

            <button
              type="button"
              onClick={handleRegenerateCover}
              style={{
                backgroundColor: "#10b981",
                color: "#ffffff",
                border: "none",
                borderRadius: 8,
                padding: "8px 12px",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              🎨 Generate Cover Art ({currentCover.label.split(" ")[0]})
            </button>

            {/* AI Manuscript Insights */}
            <div
              style={{
                backgroundColor: theme.bg,
                border: `1px solid ${theme.borderStrong}`,
                borderRadius: 10,
                padding: 10,
                fontSize: 11,
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
            >
              <div style={{ fontWeight: 700, marginBottom: 2 }}>Manuscript Insights</div>
              <div>Structure: {project.structure}</div>
              <div>Tone: {project.genreTone}</div>
              <div>Language: {project.targetLanguage}</div>
            </div>

            {/* Version History & Snapshots */}
            <div
              style={{
                backgroundColor: theme.bg,
                border: `1px solid ${theme.borderStrong}`,
                borderRadius: 10,
                padding: 10,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 11, fontWeight: 700 }}>Version History</span>
                <button
                  type="button"
                  onClick={handleSaveSnapshot}
                  style={{
                    backgroundColor: theme.surfaceAlt,
                    color: theme.text,
                    border: `1px solid ${theme.borderStrong}`,
                    borderRadius: 6,
                    padding: "4px 8px",
                    fontSize: 11,
                    cursor: "pointer",
                  }}
                >
                  Save Snapshot
                </button>
              </div>

              {project.snapshots.length === 0 ? (
                <div style={{ fontSize: 11, color: theme.muted }}>
                  No snapshots saved yet.
                </div>
              ) : (
                project.snapshots.map((snap) => (
                  <div
                    key={snap.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 11,
                      padding: "4px 0",
                      borderTop: `1px solid ${theme.border}`,
                    }}
                  >
                    <span>{snap.label}</span>
                    <span style={{ color: theme.muted }}>{snap.time}</span>
                  </div>
                ))
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
