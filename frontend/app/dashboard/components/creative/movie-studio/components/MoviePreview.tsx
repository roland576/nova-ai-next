
'use client';

import React, { useRef, useState } from 'react';

interface MoviePreviewProps {
  videoUrl?: string;
  status?: 'empty' | 'generating' | 'ready' | 'error';
  progress?: number;
  errorMessage?: string;
  movieTitle?: string;
  onRetry?: () => void;
  onBack?: () => void;
  onExport?: (format: 'MP4' | 'MOV' | 'WEBM') => void;
  scenes?: {
    id: string;
    title: string;
    duration: number;
  }[];
}

export default function MoviePreview({
  videoUrl,
  status = 'empty',
  progress = 0,
  errorMessage,
  movieTitle = 'Your Movie',
  onRetry,
  onBack,
  onExport,
  scenes = [],
}: MoviePreviewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [format, setFormat] = useState<'MP4' | 'MOV' | 'WEBM'>('MP4');
  const [exportMessage, setExportMessage] = useState('');

  const safeProgress = Math.min(100, Math.max(0, progress));

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
      } catch {
        setPlaying(false);
      }
    } else {
      video.pause();
    }
  };

  const replay = () => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    void video.play().catch(() => setPlaying(false));
  };

  const toggleFullscreen = async () => {
    const video = videoRef.current;
    if (!video) return;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await video.requestFullscreen();
      }
    } catch {
      // Fullscreen is not supported in every browser.
    }
  };

  const formatTime = (seconds: number) => {
    if (!Number.isFinite(seconds)) return '00:00';

    const minutes = Math.floor(seconds / 60);
    const remaining = Math.floor(seconds % 60);

    return `${String(minutes).padStart(2, '0')}:${String(
      remaining
    ).padStart(2, '0')}`;
  };

  const handleExport = () => {
    if (status !== 'ready' || !videoUrl) return;

    if (onExport) {
      onExport(format);
      return;
    }

    setExportMessage(
      'Export service is not connected yet. Connect the rendering backend to export your movie.'
    );
  };

  return (
    <main className="min-h-screen w-full bg-[#080e1b] p-4 text-white sm:p-6 lg:p-8">

      {/* TOP NAVIGATION */}
      <header className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-2xl">
            🎬
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-wide">
              NOVA AI <span className="text-cyan-300">MOVIE STUDIO</span>
            </h1>
            <p className="text-xs text-slate-400">
              Final Preview & Export Workspace
            </p>
          </div>
        </div>

        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="rounded-xl border border-white/10 px-5 py-2.5 text-sm font-semibold transition hover:border-cyan-400 hover:text-cyan-300"
          >
            ← Back to Edit
          </button>
        )}
      </header>

      {/* MOVIE TITLE */}
      <section className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="mb-1 text-xs uppercase tracking-[0.2em] text-cyan-300">
              Final Production
            </p>

            <h2 className="text-2xl font-bold sm:text-3xl">
              {movieTitle}
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Review your completed movie before exporting.
            </p>
          </div>

          <span className={`rounded-full px-4 py-2 text-xs font-bold ${
            status === 'ready'
              ? 'bg-emerald-400/10 text-emerald-300'
              : status === 'generating'
              ? 'bg-cyan-400/10 text-cyan-300'
              : status === 'error'
              ? 'bg-red-400/10 text-red-300'
              : 'bg-white/10 text-slate-300'
          }`}>
            {status === 'ready'
              ? '● READY'
              : status === 'generating'
              ? '● GENERATING'
              : status === 'error'
              ? '● ERROR'
              : '● AWAITING VIDEO'}
          </span>
        </div>
      </section>

      {/* MAIN PREVIEW PLAYER */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_320px]">

        <div className="min-w-0">

          <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#030813] shadow-2xl shadow-cyan-950/20">

            {status === 'ready' && videoUrl && (
              <video
                ref={videoRef}
                src={videoUrl}
                controls={false}
                muted={muted}
                playsInline
                preload="metadata"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
                className="h-full w-full object-contain"
              />
            )}

            {status === 'empty' && (
              <div className="max-w-md px-6 text-center">
                <div className="mb-5 text-6xl">🎥</div>
                <h3 className="text-xl font-bold">
                  Your Movie Preview
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Your final video will appear here when production is complete.
                </p>
              </div>
            )}

            {status === 'generating' && (
              <div className="w-full max-w-md px-6 text-center">
                <div className="mb-5 text-5xl">🎬</div>

                <h3 className="text-xl font-bold">
                  Production in Progress
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  Waiting for the connected video generation service.
                </p>

                <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-cyan-400 transition-all"
                    style={{ width: `${safeProgress}%` }}
                  />
                </div>

                <p className="mt-2 font-semibold text-cyan-300">
                  {safeProgress}%
                </p>
              </div>
            )}

            {status === 'ready' && !videoUrl && (
              <div className="px-6 text-center">
                <div className="text-5xl">⚠️</div>
                <h3 className="mt-4 font-bold">
                  Video Source Unavailable
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  No playable video URL has been supplied.
                </p>
              </div>
            )}

            {status === 'error' && (
              <div className="px-6 text-center">
                <div className="text-5xl">⚠️</div>

                <h3 className="mt-4 font-bold">
                  Production Failed
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  {errorMessage || 'Something went wrong during production.'}
                </p>

                {onRetry && (
                  <button
                    type="button"
                    onClick={onRetry}
                    className="mt-5 rounded-xl bg-cyan-400 px-5 py-2 font-semibold text-slate-950"
                  >
                    Retry Production
                  </button>
                )}
              </div>
            )}
          </div>

          {/* PLAYER CONTROLS */}
          {status === 'ready' && videoUrl && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#101a2b] p-4">

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="rounded-lg bg-cyan-400 px-4 py-2 text-sm font-bold text-slate-950"
                >
                  {playing ? 'Pause' : 'Play'}
                </button>

                <button
                  type="button"
                  onClick={replay}
                  className="rounded-lg border border-white/10 px-4 py-2 text-sm"
                >
                  Replay
                </button>

                <button
                  type="button"
                  onClick={() => setMuted(!muted)}
                  className="rounded-lg border border-white/10 px-4 py-2 text-sm"
                >
                  {muted ? 'Unmute' : 'Mute'}
                </button>
              </div>

              <button
                type="button"
                onClick={toggleFullscreen}
                className="rounded-lg border border-white/10 px-4 py-2 text-sm"
              >
                Fullscreen
              </button>
            </div>
          )}

          {/* SCENE TIMELINE */}
          <section className="mt-6 rounded-2xl border border-white/10 bg-[#101a2b] p-5">

            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-bold">Movie Scene Timeline</h3>
              <span className="text-xs text-slate-400">
                {scenes.length} scenes
              </span>
            </div>

            {scenes.length > 0 ? (
              <div className="space-y-3">
                {scenes.map((scene, index) => (
                  <div
                    key={scene.id}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#080e1b] p-3"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 font-bold text-cyan-300">
                      {index + 1}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">
                        {scene.title}
                      </p>
                      <p className="text-xs text-slate-400">
                        {scene.duration} seconds
                      </p>
                    </div>

                    <span className="text-xs text-slate-500">
                      Scene {index + 1}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-400">
                Your selected scenes will appear here after connecting the project timeline.
              </p>
            )}
          </section>
        </div>

        {/* EXPORT SIDEBAR */}
        <aside className="space-y-5">

          <section className="rounded-2xl border border-cyan-400/20 bg-[#101a2b] p-5">
            <h3 className="text-lg font-bold">
              Export Movie
            </h3>

            <p className="mt-1 text-xs text-slate-400">
              Choose your preferred video format.
            </p>

            <div className="mt-5 space-y-3">
              {(['MP4', 'MOV', 'WEBM'] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setFormat(item);
                    setExportMessage('');
                  }}
                  className={`flex w-full items-center justify-between rounded-xl border p-4 text-sm font-semibold transition ${
                    format === item
                      ? 'border-cyan-400 bg-cyan-400/10 text-cyan-300'
                      : 'border-white/10 bg-[#080e1b] text-slate-300 hover:border-white/30'
                  }`}
                >
                  <span>{item}</span>
                  <span>{format === item ? '✓ Selected' : 'Select'}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={status !== 'ready' || !videoUrl}
              onClick={handleExport}
              className="mt-5 w-full rounded-xl bg-gradient-to-r from-cyan-400 to-blue-400 px-5 py-3 font-bold text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Export Video →
            </button>

            {exportMessage && (
              <p className="mt-3 text-xs leading-5 text-amber-300">
                {exportMessage}
              </p>
            )}

            <p className="mt-3 text-center text-xs text-slate-500">
              Export requires a connected rendering service.
            </p>
          </section>

          {/* PROJECT INFORMATION */}
          <section className="rounded-2xl border border-white/10 bg-[#101a2b] p-5">
            <h3 className="font-bold">Project Information</h3>

            <div className="mt-4 space-y-4 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-slate-400">Movie</span>
                <span className="max-w-[60%] truncate text-right">
                  {movieTitle}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-400">Status</span>
                <span className="capitalize">{status}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-400">Progress</span>
                <span>{safeProgress}%</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-400">Scenes</span>
                <span>{scenes.length}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-400">Format</span>
                <span className="text-cyan-300">{format}</span>
              </div>
            </div>
          </section>

          {/* QUALITY NOTICE */}
          <section className="rounded-2xl border border-white/10 bg-[#101a2b] p-5">
            <div className="flex items-center gap-2">
              <span>✨</span>
              <h3 className="font-bold">NOVA AI Studio</h3>
            </div>

            <p className="mt-2 text-xs leading-5 text-slate-400">
              Your final movie workspace. Review your production and prepare it for export.
            </p>
          </section>

        </aside>
      </section>

      {/* BOTTOM NAVIGATION */}
      {onBack && (
        <footer className="mt-8 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-6">
          <button
            type="button"
            onClick={onBack}
            className="rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold hover:border-cyan-400"
          >
            ← Continue Editing
          </button>

          <span className="self-center text-xs text-slate-500">
            NOVA AI · Movie Studio
          </span>
        </footer>
      )}
    </main>
  );
}
