"use client";

import React, { useState, useRef, useEffect } from "react";

interface DevelopmentCentreProps {
  onBack?: () => void;
}

const UI_LANGUAGES = [
  { code: "EN", label: "English" },
  { code: "FR", label: "Français" },
  { code: "SW", label: "Kiswahili" },
  { code: "ES", label: "Español" },
  { code: "AR", label: "العربية (RTL)" },
];

export default function DevelopmentCentre({ onBack }: DevelopmentCentreProps) {
  // Part 1 State: Theme, Language, Prompt, Attachments
  const [darkMode, setDarkMode] = useState(true);
  const [uiLang, setUiLang] = useState(UI_LANGUAGES[0]);
  const [prompt, setPrompt] = useState("");
  const [showPlusMenu, setShowPlusMenu] = useState(false);
  const [attachedItems, setAttachedItems] = useState<string[]>([]);
  const [draftStatus, setDraftStatus] = useState("100% Client-Owned Code");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const isRTL = uiLang.code === "AR";

  useEffect(() => {
    if (!prompt.trim()) return;
    setDraftStatus("Saving draft...");
    const timer = setTimeout(() => {
      setDraftStatus("✓ Draft saved • 100% Client-Owned Code");
    }, 500);
    return () => clearTimeout(timer);
  }, [prompt]);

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

  const theme = darkMode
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
          marginBottom: 20,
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

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <select
            aria-label="Interface Language"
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
        </div>
      </header>

      {/* Split-Screen Shell: Left Builder | Right Live Preview */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
          gap: 18,
        }}
      >
        {/* LEFT PANEL: 1. BUILDER */}
        <section
          style={{
            backgroundColor: theme.surface,
            border: `1px solid ${theme.border}`,
            borderRadius: 16,
            padding: 16,
            display: "flex",
            flexDirection: "column",
            gap: 14,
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
              1. BUILDER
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
              placeholder="Describe the app, website, or game you want to build..."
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

            {/* Prompt Bottom Toolbar: (+) Menu & Build Button */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderTop: `1px solid ${theme.border}`,
                paddingTop: 10,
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

              <button
                type="button"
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
                Build →
              </button>
            </div>
          </div>

          {/* Placeholder Slot for Part 2 & Part 3 */}
          <div
            style={{
              padding: 12,
              borderRadius: 12,
              border: `1px dashed ${theme.borderStrong}`,
              fontSize: 12,
              color: theme.muted,
              textAlign: "center",
            }}
          >
            Part 2 & 3 Controls (Voice Input/Output, Apps/Websites/Games Pills,
            Templates, Game Music & Currency) will plug in here next.
          </div>
        </section>

        {/* RIGHT PANEL: 2. LIVE APP PREVIEW */}
        <section
          style={{
            backgroundColor: theme.surface,
            border: `1px solid ${theme.border}`,
            borderRadius: 16,
            padding: 16,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            minHeight: 320,
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 700, color: "#3b82f6" }}>
            2. LIVE APP PREVIEW
          </div>

          <div
            style={{
              textAlign: "center",
              color: theme.muted,
              fontSize: 13,
              padding: "40px 16px",
            }}
          >
            Your built app, website, or game will appear here for live testing
            and continuous editing.
          </div>

          <div
            style={{
              backgroundColor: theme.bg,
              border: `1px solid ${theme.borderStrong}`,
              borderRadius: 10,
              padding: "9px 12px",
              fontSize: 12,
              color: theme.muted,
            }}
          >
            Continue editing this app in preview...
          </div>
        </section>
      </div>
    </div>
  );
}
