
'use client';

import React, { useRef, useState } from 'react';

interface MoviePreviewProps {
  videoUrl?: string;
  status?: 'empty' | 'generating' | 'ready' | 'error';
  progress?: number;
  errorMessage?: string;
  movieTitle?: string;
  onRetry?: () => void;
}

export default function MoviePreview({
  videoUrl,
  status = 'empty',
  progress = 0,
  errorMessage,
  movieTitle = 'Your Movie',
  onRetry,
}: MoviePreviewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const safeProgress = Math.min(100, Math.max(0, progress));

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  const replay = () => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    void video.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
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
      // Fullscreen may not be supported by every browser.
    }
  };

  const formatTime = (seconds: number) => {
    if (!Number.isFinite(seconds)) return '00:00';

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${String(minutes).padStart(2, '0')}:${String(
      remainingSeconds
    ).padStart(2, '0')}`;
  };

  return (
    <section className="w-full space-y-5 rounded-2xl border border-white/10 bg-[#101a2b] p-5 text-white">

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">Movie Preview</h2>
          <p className="mt-1 text-sm text-slate-400">
            Review your movie before exporting.
          </p>
        </div>

        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
          status === 'ready'
            ? 'bg-emerald-400/10 text-emerald-300'
            : status === 'generating'
            ? 'bg-cyan-400/10 text-cyan-300'
            : status === 'error'
            ? 'bg-red-400/10 text-red-300'
            : 'bg-white/10 text-slate-300'
        }`}>
          {status === 'ready'
            ? 'Ready'
            : status === 'generating'
            ? 'Generating'
            : status === 'error'
            ? 'Error'
            : 'Waiting for movie'}
        </span>
      </div>

      <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#070d18]">

        {status === 'empty' && (
          <div className="px-5 text-center">
            <div className="text-5xl">🎬</div>
            <h3 className="mt-4 text-lg font-semibold">
              Your Movie Preview
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Your generated movie will appear here when production is complete.
            </p>
          </div>
        )}

        {status === 'generating' && (
          <div className="w-full max-w-md px-6 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-4 border-cyan-400/20 border-t-cyan-400">
              <span className="text-2xl">🎥</span>
            </div>

            <h3 className="text-lg font-semibold">
              Creating Your Movie
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Your production is in progress.
            </p>

            <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-cyan-400 transition-all"
                style={{ width: `${safeProgress}%` }}
              />
            </div>

            <p className="mt-2 text-sm font-semibold text-cyan-300">
              {safeProgress}% complete
            </p>
          </div>
        )}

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

        {status === 'ready' && !videoUrl && (
          <div className="px-5 text-center">
            <div className="text-4xl">⚠️</div>
            <h3 className="mt-3 font-semibold">
              Video source unavailable
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              The movie is marked ready, but no playable video URL was supplied.
            </p>
          </div>
        )}

        {status === 'error' && (
          <div className="px-5 text-center">
            <div className="text-4xl">⚠️</div>
            <h3 className="mt-3 font-semibold">
              Movie Generation Failed
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              {errorMessage || 'Something went wrong during production.'}
            </p>

            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="mt-5 rounded-lg bg-cyan-400 px-5 py-2 text-sm font-semibold text-slate-950"
              >
                Try Again
              </button>
            )}
          </div>
        )}
      </div>

      {status === 'ready' && videoUrl && (
        <div className="space-y-4 rounded-xl border border-white/10 bg-[#0b1220] p-4">

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-semibold">{movieTitle}</h3>
              <p className="mt-1 text-xs text-slate-400">
                Generated movie preview
              </p>
            </div>

            <span className="text-xs text-emerald-300">
              Video available
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={togglePlay}
              className="rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950"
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

            <button
              type="button"
              onClick={toggleFullscreen}
              className="rounded-lg border border-white/10 px-4 py-2 text-sm"
            >
              Fullscreen
            </button>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{formatTime(videoRef.current?.currentTime || 0)}</span>
            <span>
              {formatTime(videoRef.current?.duration || 0)}
            </span>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-white/10 bg-[#0b1220] p-4">
        <h3 className="font-semibold">Preview Information</h3>

        <div className="mt-3 grid grid-cols-2 gap-4 text-xs">
          <div>
            <p className="text-slate-500">Production Status</p>
            <p className="mt-1 text-slate-200">{status}</p>
          </div>

          <div>
            <p className="text-slate-500">Progress</p>
            <p className="mt-1 text-slate-200">{safeProgress}%</p>
          </div>
        </div>
      </div>

    </section>
  );
}
