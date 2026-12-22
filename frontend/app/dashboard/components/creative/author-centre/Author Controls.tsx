"use client";

import React from "react";

export interface AuthorTheme {
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  borderStrong: string;
  text: string;
  muted: string;
}

interface AuthorControlsProps {
  theme: AuthorTheme;
  darkMode: boolean;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedStructure: string;
  setSelectedStructure: (structure: string) => void;
  genreTone: string;
  setGenreTone: (val: string) => void;
  autoGenerateCover: boolean;
  setAutoGenerateCover: (val: boolean) => void;
  targetLanguage: string;
  setTargetLanguage: (val: string) => void;
  targetLength: string;
  setTargetLength: (val: string) => void;
}

const WRITE_CATEGORIES = [
  "Novel / Book",
  "Movie Script",
  "Children's Book",
  "Article / Blog",
  "Academic Paper",
  "Poetry & Speech",
  "Functional Writing",
  "Commercial Writing",
];

const WRITING_STRUCTURES = [
  {
    id: "3-Act Story Outline",
    label: "3-Act Story Outline",
    desc: "Classic narrative structure with inciting incident, rising stakes & climax",
  },
  {
    id: "Chapter-by-Chapter Book",
    label: "Chapter-by-Chapter Book",
    desc: "Pre-structured novel sections with plot points & word goals",
  },
  {
    id: "Screenplay Format",
    label: "Screenplay Format",
    desc: "Standard industry script layout with scene headings & dialogue",
  },
  {
    id: "Research & Citations",
    label: "Research & Citations",
    desc: "Academic structure with abstracts, chapters & bibliography",
  },
];

const GENRE_TONES = [
  "Adventure • Evocative",
  "Historical • Epic",
  "Drama • Emotional",
  "Business • Formal",
  "Commercial • Persuasive",
  "Educational • Clear",
];

const TARGET_LANGUAGES = [
  "English • Kiswahili • Luganda",
  "English",
  "Kiswahili",
  "Luganda",
  "Français",
  "Español",
  "العربية (RTL)",
];

const TARGET_LENGTHS = [
  "Novel (~50,000 words)",
  "Novella (~20,000 words)",
  "Short Story / Script (~5,000 words)",
  "Article / Proposal (~1,500 words)",
];

export default function AuthorControls({
  theme,
  darkMode,
  selectedCategory,
  setSelectedCategory,
  selectedStructure,
  setSelectedStructure,
  genreTone,
  setGenreTone,
  autoGenerateCover,
  setAutoGenerateCover,
  targetLanguage,
  setTargetLanguage,
  targetLength,
  setTargetLength,
}: AuthorControlsProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* 1. Select What to Write */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 13, fontWeight: 700 }}>Select What to Write</span>
          <span
            style={{
              backgroundColor: theme.surfaceAlt,
              color: theme.muted,
              fontSize: 11,
              padding: "2px 8px",
              borderRadius: 999,
            }}
          >
            {WRITE_CATEGORIES.length} categories
          </span>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {WRITE_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                style={{
                  backgroundColor: active ? "#10b981" : theme.bg,
                  color: active ? "#ffffff" : theme.text,
                  border: `1px solid ${active ? "#10b981" : theme.borderStrong}`,
                  borderRadius: 999,
                  padding: "7px 14px",
                  fontSize: 12,
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Writing Templates & Structure */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700 }}>Writing Templates & Structure</div>
          <div style={{ fontSize: 11, color: theme.muted }}>Choose a starter format</div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 10,
          }}
        >
          {WRITING_STRUCTURES.map((tpl) => {
            const active = selectedStructure === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setSelectedStructure(tpl.id)}
                style={{
                  backgroundColor: active ? (darkMode ? "#064e3b" : "#d1fae5") : theme.bg,
                  border: `1px solid ${active ? "#10b981" : theme.borderStrong}`,
                  borderRadius: 12,
                  padding: 12,
                  textAlign: "left",
                  cursor: "pointer",
                  color: theme.text,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontWeight: 600,
                    fontSize: 13,
                    marginBottom: 4,
                  }}
                >
                  <span>{tpl.label}</span>
                  {active && <span style={{ color: "#10b981" }}>✓</span>}
                </div>
                <div style={{ fontSize: 11, color: theme.muted, lineHeight: 1.4 }}>
                  {tpl.desc}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Bottom 4-Card Settings Row (Genre, Book Cover Art, Target Language, Target Length) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
          gap: 10,
        }}
      >
        {/* Genre & Tone */}
        <div
          style={{
            backgroundColor: theme.bg,
            border: `1px solid ${theme.borderStrong}`,
            borderRadius: 12,
            padding: 10,
          }}
        >
          <label style={{ fontSize: 11, fontWeight: 600, display: "block", marginBottom: 6 }}>
            Genre & Tone
          </label>
          <select
            value={genreTone}
            onChange={(e) => setGenreTone(e.target.value)}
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
            {GENRE_TONES.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        {/* Book Cover Art Toggle */}
        <div
          style={{
            backgroundColor: theme.bg,
            border: `1px solid ${theme.borderStrong}`,
            borderRadius: 12,
            padding: 10,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 11, fontWeight: 600 }}>Book Cover Art</span>
            <input
              type="checkbox"
              checked={autoGenerateCover}
              onChange={(e) => setAutoGenerateCover(e.target.checked)}
              style={{ width: 16, height: 16, cursor: "pointer", accentColor: "#10b981" }}
            />
          </div>
          <div style={{ fontSize: 12, color: theme.muted, marginTop: 6 }}>
            {autoGenerateCover ? "Auto-Generate Cover Art" : "Cover Art Off"}
          </div>
        </div>

        {/* Target Language & Localisation */}
        <div
          style={{
            backgroundColor: theme.bg,
            border: `1px solid ${theme.borderStrong}`,
            borderRadius: 12,
            padding: 10,
          }}
        >
          <label style={{ fontSize: 11, fontWeight: 600, display: "block", marginBottom: 6 }}>
            Target Language & Localisation
          </label>
          <select
            value={targetLanguage}
            onChange={(e) => setTargetLanguage(e.target.value)}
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
            {TARGET_LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>

        {/* Target Length */}
        <div
          style={{
            backgroundColor: theme.bg,
            border: `1px solid ${theme.borderStrong}`,
            borderRadius: 12,
            padding: 10,
          }}
        >
          <label style={{ fontSize: 11, fontWeight: 600, display: "block", marginBottom: 6 }}>
            Target Length
          </label>
          <select
            value={targetLength}
            onChange={(e) => setTargetLength(e.target.value)}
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
            {TARGET_LENGTHS.map((len) => (
              <option key={len} value={len}>
                {len}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
