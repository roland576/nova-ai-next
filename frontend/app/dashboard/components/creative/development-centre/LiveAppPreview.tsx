"use client";

import React, { useState } from "react";
import { BuildCategory, BuilderTheme } from "./BuilderControls";

export type DeviceViewport = "desktop" | "tablet" | "mobile";

export interface BuiltProject {
  id: string;
  name: string;
  category: BuildCategory;
  template: string;
  techStack: string;
  appLocale: string;
  includeBackend: boolean;
  music?: string;
  promptHistory: string[];
  accentColor: string;
  createdAt: string;
}

interface LiveAppPreviewProps {
  theme: BuilderTheme;
  projects: BuiltProject[];
  activeProject: BuiltProject | null;
  onSelectProject: (id: string) => void;
  onApplyPreviewEdit: (editInstruction: string) => void;
  onUndoEdit: () => void;
  onExportProject: () => void;
}

export default function LiveAppPreview({
  theme,
  projects,
  activeProject,
  onSelectProject,
  onApplyPreviewEdit,
  onUndoEdit,
  onExportProject,
}: LiveAppPreviewProps) {
  const [viewport, setViewport] = useState<DeviceViewport>("desktop");
  const [editInput, setEditInput] = useState("");

  const handleSubmitEdit = () => {
    if (!editInput.trim() || !activeProject) return;
    onApplyPreviewEdit(editInput.trim());
    setEditInput("");
  };

  return (
    <section
      style={{
        backgroundColor: theme.surface,
        border: `1px solid ${theme.border}`,
        borderRadius: 16,
        padding: 16,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 14,
        minHeight: 420,
      }}
    >
      {/* Top Toolbar: Stored Builds Selector, Device Switcher & Export */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 8,
          borderBottom: `1px solid ${theme.border}`,
          paddingBottom: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: "#3b82f6" }}>
            2. LIVE APP PREVIEW
          </span>

          {projects.length > 0 && activeProject && (
            <select
              aria-label="Stored Builds"
              value={activeProject.id}
              onChange={(e) => onSelectProject(e.target.value)}
              style={{
                backgroundColor: theme.bg,
                color: theme.text,
                border: `1px solid ${theme.borderStrong}`,
                borderRadius: 8,
                padding: "4px 8px",
                fontSize: 12,
                maxWidth: 160,
              }}
            >
              {projects.map((proj) => (
                <option key={proj.id} value={proj.id}>
                  {proj.name} ({proj.category})
                </option>
              ))}
            </select>
          )}
        </div>

        {activeProject && (
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {(["desktop", "tablet", "mobile"] as DeviceViewport[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setViewport(mode)}
                style={{
                  backgroundColor:
                    viewport === mode ? activeProject.accentColor : theme.surfaceAlt,
                  color: viewport === mode ? "#ffffff" : theme.text,
                  border: "none",
                  borderRadius: 7,
                  padding: "4px 9px",
                  fontSize: 11,
                  fontWeight: 500,
                  cursor: "pointer",
                  textTransform: "capitalize",
                }}
              >
                {mode}
              </button>
            ))}

            <button
              type="button"
              onClick={onExportProject}
              style={{
                backgroundColor: theme.surfaceAlt,
                color: theme.text,
                border: `1px solid ${theme.borderStrong}`,
                borderRadius: 7,
                padding: "4px 10px",
                fontSize: 11,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              ⬇ Export
            </button>
          </div>
        )}
      </div>

      {/* Center Stage: Live Rendered App Frame */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {activeProject ? (
          <div
            style={{
              width: "100%",
              maxWidth:
                viewport === "mobile" ? 340 : viewport === "tablet" ? 540 : "100%",
              backgroundColor: theme.bg,
              border: `1px solid ${theme.borderStrong}`,
              borderRadius: 14,
              overflow: "hidden",
              transition: "max-width 0.25s ease",
            }}
          >
            {/* Simulated App Top Bar */}
            <div
              style={{
                padding: "10px 14px",
                borderBottom: `2px solid ${activeProject.accentColor}`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: 13,
              }}
            >
              <span style={{ fontWeight: 700 }}>{activeProject.name}</span>
              <span
                style={{
                  backgroundColor: theme.surfaceAlt,
                  padding: "2px 8px",
                  borderRadius: 999,
                  fontSize: 11,
                }}
              >
                ● Running Live
              </span>
            </div>

            {/* Simulated App Content */}
            <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 12 }}>
              <div
                style={{
                  backgroundColor: activeProject.accentColor,
                  padding: 14,
                  borderRadius: 10,
                  color: "#ffffff",
                }}
              >
                <div style={{ fontWeight: 700, fontSize: 15 }}>
                  {activeProject.template} ({activeProject.category})
                </div>
                <div style={{ fontSize: 12, opacity: 0.92, marginTop: 4 }}>
                  {activeProject.techStack} • {activeProject.appLocale}
                </div>
                <div style={{ fontSize: 11, opacity: 0.88, marginTop: 4 }}>
                  {activeProject.includeBackend ? "✓ Supabase Auth & DB Active" : "Frontend Only"}
                  {activeProject.music ? ` • 🎵 ${activeProject.music}` : ""}
                </div>
              </div>

              {/* Applied Build & Edit History */}
              <div
                style={{
                  backgroundColor: theme.surface,
                  border: `1px solid ${theme.border}`,
                  borderRadius: 10,
                  padding: 10,
                }}
              >
                <div style={{ fontSize: 11, color: theme.muted, marginBottom: 6 }}>
                  Stored Build & Preview Edits:
                </div>
                {activeProject.promptHistory.map((item, idx) => (
                  <div key={idx} style={{ fontSize: 12, padding: "3px 0" }}>
                    ✓ {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div
            style={{
              textAlign: "center",
              color: theme.muted,
              fontSize: 13,
              padding: "36px 16px",
            }}
          >
            Describe your project on the left and click <strong>Build →</strong>. It will
            appear here like a live app so you can keep editing it.
          </div>
        )}
      </div>

      {/* Bottom Bar: Continue Editing in Preview */}
      <div
        style={{
          display: "flex",
          gap: 8,
          backgroundColor: theme.bg,
          border: `1px solid ${theme.borderStrong}`,
          padding: 8,
          borderRadius: 12,
        }}
      >
        <input
          type="text"
          disabled={!activeProject}
          value={editInput}
          onChange={(e) => setEditInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmitEdit()}
          placeholder={
            activeProject
              ? "Continue editing this app in preview..."
              : "Build an app first to unlock live preview editing..."
          }
          style={{
            flex: 1,
            backgroundColor: "transparent",
            border: "none",
            color: theme.text,
            fontSize: 13,
            outline: "none",
          }}
        />

        {activeProject && activeProject.promptHistory.length > 1 && (
          <button
            type="button"
            onClick={onUndoEdit}
            style={{
              backgroundColor: theme.surfaceAlt,
              color: theme.text,
              border: `1px solid ${theme.borderStrong}`,
              borderRadius: 8,
              padding: "6px 10px",
              fontSize: 12,
              cursor: "pointer",
            }}
          >
            ↶ Undo
          </button>
        )}

        <button
          type="button"
          disabled={!activeProject || !editInput.trim()}
          onClick={handleSubmitEdit}
          style={{
            backgroundColor: activeProject ? "#3b82f6" : theme.surfaceAlt,
            color: activeProject ? "#ffffff" : theme.muted,
            border: "none",
            borderRadius: 8,
            padding: "7px 14px",
            fontWeight: 600,
            fontSize: 12,
            cursor: activeProject ? "pointer" : "not-allowed",
          }}
        >
          Update App
        </button>
      </div>
    </section>
  );
}
