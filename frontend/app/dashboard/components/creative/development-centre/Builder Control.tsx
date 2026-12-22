"use client";

import React from "react";

export type BuildCategory = "Apps" | "Websites" | "Games" | "Software" | "Others";

export interface BuilderTheme {
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  borderStrong: string;
  text: string;
  muted: string;
}

interface BuilderControlsProps {
  theme: BuilderTheme;
  darkMode: boolean;
  selectedCategory: BuildCategory;
  setSelectedCategory: (category: BuildCategory) => void;
  selectedTemplate: string;
  setSelectedTemplate: (template: string) => void;
  accentColor: string;
  setAccentColor: (color: string) => void;
  includeBackend: boolean;
  setIncludeBackend: (include: boolean) => void;
  selectedMusic: string;
  setSelectedMusic: (music: string) => void;
  selectedTechStack: string;
  setSelectedTechStack: (stack: string) => void;
  selectedAppLocale: string;
  setSelectedAppLocale: (locale: string) => void;
  onUploadSupportFiles: () => void;
}

const BUILD_CATEGORIES: BuildCategory[] = [
  "Apps",
  "Websites",
  "Games",
  "Software",
  "Others",
];

const TEMPLATES_BY_CATEGORY: Record<
  BuildCategory,
  { id: string; label: string; desc: string }[]
> = {
  Apps: [
    { id: "Dashboard", label: "Dashboard", desc: "Analytics, sidebar & metric cards" },
    { id: "Login", label: "Login", desc: "Auth screens & session flow" },
    { id: "E-Commerce", label: "E-Commerce", desc: "Shop, cart & Mobile Money" },
    { id: "Colour themes", label: "Colour themes", desc: "Custom palette & dark/light mode" },
  ],
  Websites: [
    { id: "SaaS Landing", label: "SaaS Landing", desc: "Hero, pricing & FAQ sections" },
    { id: "E-Commerce", label: "E-Commerce", desc: "Online storefront & checkout" },
    { id: "Booking & Portfolio", label: "Booking & Portfolio", desc: "Services, gallery & calendar" },
    { id: "Colour themes", label: "Colour themes", desc: "Brand palette & responsive grid" },
  ],
  Games: [
    { id: "2D Arcade", label: "2D Arcade", desc: "Score, lives & touch/key controls" },
    { id: "Puzzle & Quiz", label: "Puzzle & Quiz", desc: "Levels, timer & hint system" },
    { id: "Multiplayer Lobby", label: "Multiplayer Lobby", desc: "Leaderboard & match rooms" },
    { id: "Colour themes", label: "Colour themes", desc: "Retro, neon & adventure skins" },
  ],
  Software: [
    { id: "Dashboard", label: "Dashboard", desc: "Admin panel & data tables" },
    { id: "Login", label: "Login", desc: "Role-based access & API keys" },
    { id: "CRM & Inventory", label: "CRM & Inventory", desc: "Records, invoices & reports" },
    { id: "Colour themes", label: "Colour themes", desc: "Enterprise dark/light UI" },
  ],
  Others: [
    { id: "Dashboard", label: "Dashboard", desc: "General workspace & cards" },
    { id: "Login", label: "Login", desc: "Member sign-in portal" },
    { id: "AI Tool & Chatbot", label: "AI Tool & Chatbot", desc: "Prompt input & smart output" },
    { id: "Colour themes", label: "Colour themes", desc: "Custom starter palette" },
  ],
};

const ACCENT_COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ec4899", "#06b6d4"];

const GAME_TRACKS = [
  "Retro 8-Bit Arcade",
  "Ambient Sci-Fi Synth",
  "Epic Orchestral Adventure",
  "Afrobeat Rhythm Loop",
  "Lo-Fi Chill Loop",
  "None",
];

const TECH_STACKS = [
  "Next.js / TypeScript",
  "React Native (iOS & Android)",
  "Python / FastAPI",
  "HTML / CSS / JavaScript",
  "Unity / WebGL (Games)",
];

const APP_LOCALES = [
  "English • UGX / KES / USD & Mobile Money",
  "Multilingual (EN/FR/SW) • Mobile Money & Card",
  "English • USD / Stripe & PayPal",
  "French • EUR / Mobile Money",
  "Spanish • USD / EUR",
  "Arabic (RTL) • AED / SAR / USD",
];

export default function BuilderControls({
  theme,
  darkMode,
  selectedCategory,
  setSelectedCategory,
  selectedTemplate,
  setSelectedTemplate,
  accentColor,
  setAccentColor,
  includeBackend,
  setIncludeBackend,
  selectedMusic,
  setSelectedMusic,
  selectedTechStack,
  setSelectedTechStack,
  selectedAppLocale,
  setSelectedAppLocale,
  onUploadSupportFiles,
}: BuilderControlsProps) {
  const activeTemplates = TEMPLATES_BY_CATEGORY[selectedCategory];

  const handleCategorySwitch = (category: BuildCategory) => {
    setSelectedCategory(category);
    const firstTemplate = TEMPLATES_BY_CATEGORY[category][0]?.id || "Dashboard";
    setSelectedTemplate(firstTemplate);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {/* 1. Select What to Build */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <label style={{ fontSize: 13, fontWeight: 600 }}>Select what to Build</label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {BUILD_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategorySwitch(category)}
                style={{
                  backgroundColor: active ? "#2563eb" : theme.bg,
                  color: active ? "#ffffff" : theme.text,
                  border: `1px solid ${active ? "#3b82f6" : theme.borderStrong}`,
                  borderRadius: 999,
                  padding: "6px 14px",
                  fontSize: 13,
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Dynamic Templates (4 per Category) */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <label style={{ fontSize: 13, fontWeight: 600 }}>
            {selectedCategory} Templates
          </label>
          <span style={{ fontSize: 11, color: theme.muted }}>4 presets</span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: 8,
          }}
        >
          {activeTemplates.map((tpl) => {
            const active = selectedTemplate === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setSelectedTemplate(tpl.id)}
                style={{
                  backgroundColor: active ? (darkMode ? "#172554" : "#dbeafe") : theme.bg,
                  border: `1px solid ${active ? "#3b82f6" : theme.borderStrong}`,
                  borderRadius: 10,
                  padding: 10,
                  textAlign: "left",
                  cursor: "pointer",
                  color: theme.text,
                }}
              >
                <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 2 }}>
                  {tpl.label}
                </div>
                <div style={{ fontSize: 11, color: theme.muted }}>{tpl.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Accent Colour, Auth/DB Toggle & Other Support Files */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
          gap: 8,
        }}
      >
        <div
          style={{
            backgroundColor: theme.bg,
            border: `1px solid ${theme.borderStrong}`,
            borderRadius: 10,
            padding: "8px 10px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 500 }}>Colour</span>
          <div style={{ display: "flex", gap: 6 }}>
            {ACCENT_COLORS.map((hex) => (
              <button
                key={hex}
                type="button"
                onClick={() => setAccentColor(hex)}
                aria-label={`Select accent color ${hex}`}
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  backgroundColor: hex,
                  border:
                    accentColor === hex
                      ? `2px solid ${darkMode ? "#ffffff" : "#0f172a"}`
                      : "none",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>
        </div>

        <div
          style={{
            backgroundColor: theme.bg,
            border: `1px solid ${theme.borderStrong}`,
            borderRadius: 10,
            padding: "8px 10px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div style={{ fontSize: 12, fontWeight: 600 }}>Auth & DB</div>
            <div style={{ fontSize: 10, color: theme.muted }}>Supabase</div>
          </div>
          <input
            type="checkbox"
            checked={includeBackend}
            onChange={(e) => setIncludeBackend(e.target.checked)}
            style={{ width: 16, height: 16, cursor: "pointer" }}
          />
        </div>

        <div
          style={{
            backgroundColor: theme.bg,
            border: `1px solid ${theme.borderStrong}`,
            borderRadius: 10,
            padding: "8px 10px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 500 }}>Support Files</span>
          <button
            type="button"
            onClick={onUploadSupportFiles}
            style={{
              backgroundColor: theme.surfaceAlt,
              color: theme.text,
              border: `1px solid ${theme.borderStrong}`,
              borderRadius: 7,
              padding: "4px 9px",
              fontSize: 11,
              cursor: "pointer",
            }}
          >
            + Upload
          </button>
        </div>
      </div>

      {/* 4. Conditional Game Music, Tech Stack & App Language / Currency */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
          gap: 8,
        }}
      >
        {selectedCategory === "Games" && (
          <div
            style={{
              backgroundColor: theme.bg,
              border: `1px solid ${theme.borderStrong}`,
              borderRadius: 10,
              padding: 10,
            }}
          >
            <label style={{ fontSize: 11, fontWeight: 600, display: "block", marginBottom: 4 }}>
              Music (For Games)
            </label>
            <select
              value={selectedMusic}
              onChange={(e) => setSelectedMusic(e.target.value)}
              style={{
                width: "100%",
                backgroundColor: theme.surfaceAlt,
                color: theme.text,
                border: `1px solid ${theme.borderStrong}`,
                borderRadius: 8,
                padding: "7px 8px",
                fontSize: 12,
              }}
            >
              {GAME_TRACKS.map((track) => (
                <option key={track} value={track}>
                  {track}
                </option>
              ))}
            </select>
          </div>
        )}

        <div
          style={{
            backgroundColor: theme.bg,
            border: `1px solid ${theme.borderStrong}`,
            borderRadius: 10,
            padding: 10,
          }}
        >
          <label style={{ fontSize: 11, fontWeight: 600, display: "block", marginBottom: 4 }}>
            Tech Stack & Language
          </label>
          <select
            value={selectedTechStack}
            onChange={(e) => setSelectedTechStack(e.target.value)}
            style={{
              width: "100%",
              backgroundColor: theme.surfaceAlt,
              color: theme.text,
              border: `1px solid ${theme.borderStrong}`,
              borderRadius: 8,
              padding: "7px 8px",
              fontSize: 12,
            }}
          >
            {TECH_STACKS.map((stack) => (
              <option key={stack} value={stack}>
                {stack}
              </option>
            ))}
          </select>
        </div>

        <div
          style={{
            backgroundColor: theme.bg,
            border: `1px solid ${theme.borderStrong}`,
            borderRadius: 10,
            padding: 10,
          }}
        >
          <label style={{ fontSize: 11, fontWeight: 600, display: "block", marginBottom: 4 }}>
            App Language & Currency
          </label>
          <select
            value={selectedAppLocale}
            onChange={(e) => setSelectedAppLocale(e.target.value)}
            style={{
              width: "100%",
              backgroundColor: theme.surfaceAlt,
              color: theme.text,
              border: `1px solid ${theme.borderStrong}`,
              borderRadius: 8,
              padding: "7px 8px",
              fontSize: 12,
            }}
          >
            {APP_LOCALES.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
