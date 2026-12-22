"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Music,
  Film,
  Code2,
  BookOpen,
  Sparkles,
  ArrowRight,
  X,
  Layers,
} from "lucide-react";

import DevelopmentCentre from "./creative/development-centre/DevelopmentCentre";
import AuthorCentre from "./creative/author-centre/AuthorCentre";

export interface CreativeStudioProps {
  isOpen?: boolean;
  onClose?: () => void;
  onSelectStudio?: (studioId: string) => void;
}

interface StudioPackage {
  id: "music-studio" | "movie-studio" | "development-centre" | "author-centre";
  title: string;
  tagline: string;
  description: string;
  badge: string;
  route: string;
  accentColor: string;
  glowBg: string;
  borderColor: string;
  icon: React.ElementType;
}

const STUDIO_PACKAGES: StudioPackage[] = [
  {
    id: "music-studio",
    title: "Music Studio",
    tagline: "AI Beats, Vocals & Mastering",
    description:
      "Compose Afrobeats, Amapiano, Gospel, and orchestral tracks, write lyrics, and record vocals.",
    badge: "Audio & Sound",
    route: "/dashboard/music-studio",
    accentColor: "#a855f7",
    glowBg: "rgba(168, 85, 247, 0.12)",
    borderColor: "rgba(168, 85, 247, 0.35)",
    icon: Music,
  },
  {
    id: "movie-studio",
    title: "Movie Studio",
    tagline: "AI Video, Scenes & Storyboards",
    description:
      "Direct cinematic scenes, generate characters, edit timelines, and produce full video stories.",
    badge: "Cinema & Video",
    route: "/dashboard/movie-studio",
    accentColor: "#f59e0b",
    glowBg: "rgba(245, 158, 11, 0.12)",
    borderColor: "rgba(245, 158, 11, 0.35)",
    icon: Film,
  },
  {
    id: "development-centre",
    title: "Development Centre",
    tagline: "Apps, Websites, Games & Software",
    description:
      "Build full-stack apps, games with custom music, websites, and software with live preview editing.",
    badge: "Code & Builder",
    route: "/dashboard/development-centre",
    accentColor: "#3b82f6",
    glowBg: "rgba(59, 130, 246, 0.12)",
    borderColor: "rgba(59, 130, 246, 0.35)",
    icon: Code2,
  },
  {
    id: "author-centre",
    title: "Author Centre",
    tagline: "Books, Scripts & Smart Publishing",
    description:
      "Draft novels, screenplays, research articles, and formatted e-books with AI editorial tools.",
    badge: "Writing & Books",
    route: "/dashboard/author-centre",
    accentColor: "#10b981",
    glowBg: "rgba(16, 185, 129, 0.12)",
    borderColor: "rgba(16, 185, 129, 0.35)",
    icon: BookOpen,
  },
];

export default function CreativeStudio({
  isOpen = true,
  onClose,
  onSelectStudio,
}: CreativeStudioProps) {
  const router = useRouter();
  const [activeWorkspace, setActiveWorkspace] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  if (!isOpen) return null;

  // Open Development Centre directly inside the Creative Studio workspace
  if (activeWorkspace === "development-centre") {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-[#080b14]">
        <DevelopmentCentre onBack={() => setActiveWorkspace(null)} />
      </div>
    );
  }

  // Open Author Centre directly inside the Creative Studio workspace
  if (activeWorkspace === "author-centre") {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-[#080b14]">
        <AuthorCentre onBack={() => setActiveWorkspace(null)} />
      </div>
    );
  }

  const handleOpenStudio = (pkg: StudioPackage) => {
    if (onSelectStudio) {
      onSelectStudio(pkg.id);
    }

    if (pkg.id === "development-centre" || pkg.id === "author-centre") {
      setActiveWorkspace(pkg.id);
      return;
    }

    // Route to Music Studio or Movie Studio pages
    router.push(pkg.route);
  };

  return (
    <aside
      aria-label="NOVA AI Creative Studios"
      className="flex h-full w-full flex-col border-l border-slate-800 bg-[#0b1020] text-white shadow-2xl"
    >
      {/* Top Panel Header */}
      <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-lg">
            <Layers size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold tracking-tight text-white">
                Creative Studios
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 text-[10px] font-semibold text-violet-300">
                <Sparkles size={10} /> 4 PACKAGES
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Select a studio to launch its workspace
            </p>
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Creative Studios"
            className="rounded-xl border border-slate-800 bg-slate-900/80 p-2 text-slate-400 transition hover:border-slate-700 hover:text-white"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* 4 Studio Packages List */}
      <div className="flex-1 space-y-3.5 overflow-y-auto p-5">
        {STUDIO_PACKAGES.map((pkg) => {
          const Icon = pkg.icon;
          const isHovered = hoveredId === pkg.id;

          return (
            <button
              key={pkg.id}
              type="button"
              onClick={() => handleOpenStudio(pkg)}
              onMouseEnter={() => setHoveredId(pkg.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                backgroundColor: isHovered ? pkg.glowBg : "#11172a",
                borderColor: isHovered ? pkg.accentColor : pkg.borderColor,
              }}
              className="group relative w-full rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5"
            >
              <div className="flex items-start gap-3.5">
                {/* Studio Colored Icon Badge */}
                <div
                  style={{
                    backgroundColor: pkg.glowBg,
                    color: pkg.accentColor,
                    borderColor: pkg.borderColor,
                  }}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border"
                >
                  <Icon size={23} />
                </div>

                {/* Studio Details */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-white">{pkg.title}</h3>
                    <span
                      style={{
                        color: pkg.accentColor,
                        backgroundColor: pkg.glowBg,
                      }}
                      className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
                    >
                      {pkg.badge}
                    </span>
                  </div>

                  <p
                    style={{ color: pkg.accentColor }}
                    className="mt-0.5 text-xs font-medium"
                  >
                    {pkg.tagline}
                  </p>

                  <p className="mt-1.5 text-xs leading-5 text-slate-400">
                    {pkg.description}
                  </p>

                  <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-white">
                    <span>Open Workspace</span>
                    <ArrowRight
                      size={14}
                      style={{ color: pkg.accentColor }}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer Note */}
      <div className="border-t border-slate-800 px-5 py-3 text-center text-[11px] text-slate-500">
        NOVA AI Creative Suite • Instant Studio Workspaces
      </div>
    </aside>
  );
}
