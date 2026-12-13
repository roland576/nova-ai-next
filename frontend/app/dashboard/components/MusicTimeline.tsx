
'use client';

import React, { useRef, useState } from 'react';
import {
  AudioWaveform, Play, Pause, Square, Plus, UploadCloud,
  Scissors, Copy, Trash2, Volume2, Headphones,
  Music2, Mic, Drum, ZoomIn, ZoomOut, RotateCcw,
  Download, Layers, Clock3, Settings2, ChevronDown,
  CheckCircle2, MoveHorizontal, SlidersHorizontal
} from 'lucide-react';

type TrackType = 'Audio' | 'Instrument' | 'Vocal' | 'Drums';

type Track = {
  id: number;
  name: string;
  type: TrackType;
  color: string;
  volume: number;
  muted: boolean;
  solo: boolean;
  clips: Clip[];
};

type Clip = {
  id: number;
  name: string;
  start: number;
  duration: number;
};

const initialTracks: Track[] = [
  {
    id: 1,
    name: 'Main Audio',
    type: 'Audio',
    color: '#8b5cf6',
    volume: 80,
    muted: false,
    solo: false,
    clips: [{ id: 11, name: 'Main Audio Clip', start: 0, duration: 35 }],
  },
  {
    id: 2,
    name: 'Piano',
    type: 'Instrument',
    color: '#0ea5e9',
    volume: 75,
    muted: false,
    solo: false,
    clips: [{ id: 21, name: 'Piano Melody', start: 5, duration: 30 }],
  },
  {
    id: 3,
    name: 'Vocals',
    type: 'Vocal',
    color: '#ec4899',
    volume: 85,
    muted: false,
    solo: false,
    clips: [{ id: 31, name: 'Vocal Recording', start: 12, duration: 22 }],
  },
  {
    id: 4,
    name: 'Drums',
    type: 'Drums',
    color: '#f59e0b',
    volume: 70,
    muted: false,
    solo: false,
    clips: [{ id: 41, name: 'Drum Pattern', start: 0, duration: 40 }],
  },
];

const trackColors: Record<TrackType, string> = {
  Audio: '#8b5cf6',
  Instrument: '#0ea5e9',
  Vocal: '#ec4899',
  Drums: '#f59e0b',
};

export default function MusicTimeline() {
  const [tracks, setTracks] = useState<Track[]>(initialTracks);
  const [selectedTrack, setSelectedTrack] = useState<number | null>(1);
  const [selectedClip, setSelectedClip] = useState<number | null>(11);
  const [playing, setPlaying] = useState(false);
  const [playhead, setPlayhead] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [duration, setDuration] = useState(60);
  const [projectName, setProjectName] = useState('My Music Project');
  const [notice, setNotice] = useState('');
  const [showTrackMenu, setShowTrackMenu] = useState(false);
  const [masterVolume, setMasterVolume] = useState(85);
  const [snapToGrid, setSnapToGrid] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const notify = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 2800);
  };

  const updateTrack = (id: number, changes: Partial<Track>) => {
    setTracks(previous =>
      previous.map(track =>
        track.id === id ? { ...track, ...changes } : track
      )
    );
  };

  const addTrack = (type: TrackType) => {
    const id = Date.now();
    const newTrack: Track = {
      id,
      name: `${type} Track ${tracks.length + 1}`,
      type,
      color: trackColors[type],
      volume: 80,
      muted: false,
      solo: false,
      clips: [],
    };

    setTracks(previous => [...previous, newTrack]);
    setSelectedTrack(id);
    setShowTrackMenu(false);
    notify(`${type} track added.`);
  };

  const removeTrack = (id: number) => {
    setTracks(previous => previous.filter(track => track.id !== id));
    if (selectedTrack === id) setSelectedTrack(null);
    notify('Track removed.');
  };

  const addClip = (trackId: number, name = 'New Audio Clip') => {
    const clip: Clip = {
      id: Date.now(),
      name,
      start: Math.min(playhead, Math.max(0, duration - 10)),
      duration: Math.min(15, duration),
    };

    setTracks(previous =>
      previous.map(track =>
        track.id === trackId
          ? { ...track, clips: [...track.clips, clip] }
          : track
      )
    );

    setSelectedTrack(trackId);
    setSelectedClip(clip.id);
    notify('Clip added to timeline.');
  };

  const removeClip = () => {
    if (selectedClip === null) {
      notify('Select a clip first.');
      return;
    }

    setTracks(previous =>
      previous.map(track => ({
        ...track,
        clips: track.clips.filter(clip => clip.id !== selectedClip),
      }))
    );

    setSelectedClip(null);
    notify('Clip removed.');
  };

  const duplicateClip = () => {
    if (selectedClip === null) {
      notify('Select a clip first.');
      return;
    }

    setTracks(previous =>
      previous.map(track => {
        const original = track.clips.find(clip => clip.id === selectedClip);
        if (!original) return track;

        const duplicate = {
          ...original,
          id: Date.now(),
          name: `${original.name} Copy`,
          start: Math.min(original.start + original.duration, Math.max(0, duration - original.duration)),
        };

        return { ...track, clips: [...track.clips, duplicate] };
      })
    );

    notify('Clip duplicated.');
  };

  const handleAudioUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    const audioTrackId = Date.now();

    const newTracks: Track[] = files.map((file, index) => ({
      id: audioTrackId + index,
      name: file.name,
      type: 'Audio',
      color: trackColors.Audio,
      volume: 80,
      muted: false,
      solo: false,
      clips: [{
        id: audioTrackId + index + 100,
        name: file.name,
        start: 0,
        duration: 20,
      }],
    }));

    setTracks(previous => [...previous, ...newTracks]);
    setSelectedTrack(audioTrackId);
    notify(`${files.length} audio file(s) added to the timeline.`);
    event.target.value = '';
  };

  const moveClip = (trackId: number, clipId: number, newStart: number) => {
    setTracks(previous =>
      previous.map(track =>
        track.id === trackId
          ? {
              ...track,
              clips: track.clips.map(clip =>
                clip.id === clipId
                  ? {
                      ...clip,
                      start: Math.max(
                        0,
                        Math.min(duration - clip.duration, newStart)
                      ),
                    }
                  : clip
              ),
            }
          : track
      )
    );
  };

  const selectedClipData = tracks
    .flatMap(track =>
      track.clips.map(clip => ({ ...clip, trackId: track.id }))
    )
    .find(clip => clip.id === selectedClip);

  const selectedTrackData = tracks.find(track => track.id === selectedTrack);

  const gridWidth = 1000 * zoom;
  const pixelsPerSecond = gridWidth / duration;

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remaining = Math.floor(seconds % 60);
    return `${String(minutes).padStart(2, '0')}:${String(remaining).padStart(2, '0')}`;
  };

  const startPlayback = () => {
    setPlaying(true);
    notify('Timeline preview mode started.');
  };

  const stopPlayback = () => {
    setPlaying(false);
    setPlayhead(0);
  };

  const addTime = (amount: number) => {
    setPlayhead(previous =>
      Math.min(duration, Math.max(0, previous + amount))
    );
  };

  const handleTimelineClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const position = (event.clientX - rect.left) / rect.width;
    const nextTime = Math.max(0, Math.min(duration, position * duration));
    setPlayhead(nextTime);
  };

  const exportProject = () => {
    const project = {
      projectName,
      duration,
      masterVolume,
      tracks,
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(project, null, 2)], {
      type: 'application/json',
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${projectName.replace(/\s+/g, '-').toLowerCase()}-timeline.json`;
    link.click();
    URL.revokeObjectURL(url);
    notify('Timeline project settings exported.');
  };

  const TrackIcon = ({ type }: { type: TrackType }) => {
    if (type === 'Vocal') return <Mic size={18} />;
    if (type === 'Drums') return <Drum size={18} />;
    if (type === 'Instrument') return <Music2 size={18} />;
    return <AudioWaveform size={18} />;
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
            <span>Music Studio</span>
            <span>/</span>
            <span>Timeline Editor</span>
          </div>
          <h2 className="text-2xl font-bold md:text-3xl">
            Music Timeline & Editing
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Organise your audio, arrange clips and prepare your music project.
          </p>
        </div>

        <button
          onClick={exportProject}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 px-4 py-3 text-sm hover:bg-slate-800"
        >
          <Download size={17} />
          Export Timeline
        </button>
      </div>

      <section className="rounded-2xl border border-slate-800 bg-[#101625] p-4 md:p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex-1">
            <label className="mb-2 block text-xs text-slate-500">
              PROJECT NAME
            </label>
            <input
              value={projectName}
              onChange={event => setProjectName(event.target.value)}
              className="w-full max-w-sm rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-violet-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Project length</span>
            <select
              value={duration}
              onChange={event => {
                setDuration(Number(event.target.value));
                setPlayhead(0);
              }}
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm"
            >
              <option value={30}>30 seconds</option>
              <option value={60}>1 minute</option>
              <option value={120}>2 minutes</option>
              <option value={180}>3 minutes</option>
              <option value={240}>4 minutes</option>
              <option value={300}>5 minutes</option>
            </select>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-[#101625] p-4 md:p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={startPlayback}
              disabled={playing}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-600 text-white disabled:opacity-50"
              aria-label="Play preview"
            >
              <Play size={19} fill="currentColor" />
            </button>
            <button
              onClick={stopPlayback}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 text-slate-300"
              aria-label="Stop"
            >
              <Square size={16} />
            </button>
            <button
              onClick={() => setPlayhead(0)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 text-slate-300"
              aria-label="Return to start"
            >
              <RotateCcw size={17} />
            </button>
          </div>

          <div className="text-center">
            <p className="font-mono text-xl font-bold text-violet-300">
              {formatTime(playhead)}
            </p>
            <p className="text-xs text-slate-500">Playhead position</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setZoom(previous => Math.max(0.5, previous - 0.25))}
              className="rounded-lg border border-slate-700 p-2"
              aria-label="Zoom out"
            >
              <ZoomOut size={17} />
            </button>
            <span className="min-w-12 text-center text-xs text-slate-400">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom(previous => Math.min(2, previous + 0.25))}
              className="rounded-lg border border-slate-700 p-2"
              aria-label="Zoom in"
            >
              <ZoomIn size={17} />
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-4">
          <label className="flex items-center gap-2 text-xs text-slate-400">
            <input
              type="checkbox"
              checked={snapToGrid}
              onChange={event => setSnapToGrid(event.target.checked)}
              className="accent-violet-500"
            />
            Snap to grid
          </label>
          <span className="text-xs text-slate-600">
            {playing ? 'Preview mode active' : 'Ready to arrange'}
          </span>
          <div className="ml-auto flex items-center gap-2">
            <Volume2 size={16} className="text-slate-400" />
            <input
              type="range"
              min="0"
              max="100"
              value={masterVolume}
              onChange={event => setMasterVolume(Number(event.target.value))}
              className="w-24 accent-violet-500"
            />
            <span className="w-9 text-xs text-slate-400">{masterVolume}%</span>
          </div>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-800 bg-[#101625]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 p-4">
          <div className="flex items-center gap-2">
            <Layers className="text-violet-400" size={19} />
            <h3 className="font-semibold">Track Timeline</h3>
            <span className="rounded-full bg-slate-800 px-2 py-1 text-xs text-slate-400">
              {tracks.length} tracks
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <button
                onClick={() => setShowTrackMenu(previous => !previous)}
                className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-3 py-2 text-xs font-semibold"
              >
                <Plus size={15} /> Add Track <ChevronDown size={14} />
              </button>

              {showTrackMenu && (
                <div className="absolute right-0 top-11 z-20 w-48 rounded-xl border border-slate-700 bg-[#171d2d] p-2 shadow-xl">
                  {(['Audio', 'Instrument', 'Vocal', 'Drums'] as TrackType[]).map(type => (
                    <button
                      key={type}
                      onClick={() => addTrack(type)}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-slate-800"
                    >
                      <TrackIcon type={type} />
                      {type} Track
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs hover:bg-slate-800"
            >
              <UploadCloud size={15} /> Import Audio
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              multiple
              className="hidden"
              onChange={handleAudioUpload}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <div style={{ minWidth: `${Math.max(850, gridWidth + 210)}px` }}>
            <div className="grid grid-cols-[210px_1fr] border-b border-slate-800">
              <div className="border-r border-slate-800 p-3 text-xs font-semibold text-slate-400">
                TRACK NAME
              </div>

              <div className="relative h-12 overflow-hidden">
                <div className="absolute inset-0 flex">
                  {Array.from({ length: 11 }, (_, index) => (
                    <div
                      key={index}
                      className="relative h-full border-l border-slate-800"
                      style={{ width: `${gridWidth / 10}px`, flexShrink: 0 }}
                    >
                      <span className="absolute left-2 top-3 text-[10px] text-slate-500">
                        {formatTime((duration / 10) * index)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {tracks.map(track => (
              <div
                key={track.id}
                className={`grid grid-cols-[210px_1fr] border-b border-slate-800 ${
                  selectedTrack === track.id ? 'bg-violet-500/[0.04]' : ''
                }`}
              >
                <div
                  onClick={() => setSelectedTrack(track.id)}
                  className="border-r border-slate-800 p-3"
                >
                  <div className="flex items-center gap-2">
                    <span style={{ color: track.color }}>
                      <TrackIcon type={track.type} />
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm font-medium">
                      {track.name}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      onClick={() => updateTrack(track.id, { muted: !track.muted })}
                      className={`rounded px-2 py-1 text-[10px] ${track.muted ? 'bg-red-500/20 text-red-300' : 'bg-slate-800 text-slate-400'}`}
                    >
                      M
                    </button>
                    <button
                      onClick={() => updateTrack(track.id, { solo: !track.solo })}
                      className={`rounded px-2 py-1 text-[10px] ${track.solo ? 'bg-yellow-500/20 text-yellow-300' : 'bg-slate-800 text-slate-400'}`}
                    >
                      S
                    </button>
                    <input
                      aria-label={`${track.name} volume`}
                      type="range"
                      min="0"
                      max="100"
                      value={track.volume}
                      onChange={event => updateTrack(track.id, { volume: Number(event.target.value) })}
                      className="min-w-0 flex-1 accent-violet-500"
                    />
                    <button
                      onClick={() => removeTrack(track.id)}
                      className="text-slate-500 hover:text-red-400"
                      aria-label={`Remove ${track.name}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div
                  className="relative min-h-[94px] overflow-hidden"
                  onClick={handleTimelineClick}
                >
                  <div
                    className="absolute inset-0 flex pointer-events-none"
                    style={{ width: `${gridWidth}px` }}
                  >
                    {Array.from({ length: 11 }, (_, index) => (
                      <div
                        key={index}
                        className="h-full border-l border-slate-800/70"
                        style={{ width: `${gridWidth / 10}px`, flexShrink: 0 }}
                      />
                    ))}
                  </div>

                  {track.clips.map(clip => (
                    <button
                      key={clip.id}
                      onClick={event => {
                        event.stopPropagation();
                        setSelectedTrack(track.id);
                        setSelectedClip(clip.id);
                      }}
                      onDoubleClick={() => {
                        const nextStart = clip.start + (snapToGrid ? 5 : 1);
                        moveClip(track.id, clip.id, nextStart);
                      }}
                      className={`absolute top-4 flex h-14 flex-col justify-center overflow-hidden rounded-lg border px-3 text-left transition ${
                        selectedClip === clip.id
                          ? 'border-white ring-2 ring-white/30'
                          : 'border-white/10'
                      }`}
                      style={{
                        left: `${clip.start * pixelsPerSecond}px`,
                        width: `${Math.max(clip.duration * pixelsPerSecond, 50)}px`,
                        backgroundColor: `${track.color}55`,
                        borderColor: track.color,
                        opacity: track.muted ? 0.3 : 1,
                      }}
                    >
                      <span className="truncate text-xs font-semibold text-white">
                        {clip.name}
                      </span>
                      <span className="text-[10px] text-white/70">
                        {formatTime(clip.start)} – {formatTime(clip.start + clip.duration)}
                      </span>
                    </button>
                  ))}

                  <div
                    className="pointer-events-none absolute bottom-0 top-0 z-10 w-px bg-red-400"
                    style={{ left: `${playhead * pixelsPerSecond}px` }}
                  >
                    <div className="-ml-1.5 h-3 w-3 rounded-full bg-red-400" />
                  </div>
                </div>
              </div>
            ))}

            {tracks.length === 0 && (
              <div className="p-10 text-center text-sm text-slate-500">
                No tracks yet. Add a track or import audio to begin.
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-slate-800 p-4">
          <button
            onClick={() => selectedTrack !== null && addClip(selectedTrack)}
            disabled={selectedTrack === null}
            className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-3 py-2 text-xs font-semibold disabled:opacity-40"
          >
            <Plus size={15} /> Add Clip
          </button>

          <button
            onClick={duplicateClip}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs"
          >
            <Copy size={14} /> Duplicate
          </button>

          <button
            onClick={removeClip}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs text-red-300"
          >
            <Trash2 size={14} /> Delete Clip
          </button>

          <span className="ml-auto text-xs text-slate-500">
            Select a clip to edit it.
          </span>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-[#101625] p-5">
          <div className="mb-4 flex items-center gap-2">
            <Settings2 className="text-violet-400" size={19} />
            <h3 className="font-semibold">Clip Inspector</h3>
          </div>

          {selectedClipData ? (
            <div className="space-y-4">
              <div>
                <p className="text-xs text-slate-500">SELECTED CLIP</p>
                <p className="mt-1 font-semibold">{selectedClipData.name}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-900 p-3">
                  <p className="text-xs text-slate-500">Start position</p>
                  <p className="mt-1 font-mono text-lg">{formatTime(selectedClipData.start)}</p>
                </div>
                <div className="rounded-xl bg-slate-900 p-3">
                  <p className="text-xs text-slate-500">Clip duration</p>
                  <p className="mt-1 font-mono text-lg">{formatTime(selectedClipData.duration)}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => moveClip(selectedClipData.trackId, selectedClipData.id, selectedClipData.start - 5)}
                  className="rounded-lg border border-slate-700 px-3 py-2 text-xs"
                >
                  Move left
                </button>
                <button
                  onClick={() => moveClip(selectedClipData.trackId, selectedClipData.id, selectedClipData.start + 5)}
                  className="rounded-lg border border-slate-700 px-3 py-2 text-xs"
                >
                  Move right
                </button>
                <button
                  onClick={() => {
                    setTracks(previous => previous.map(track => ({
                      ...track,
                      clips: track.clips.map(clip =>
                        clip.id === selectedClipData.id
                          ? { ...clip, duration: Math.min(duration - clip.start, clip.duration + 5) }
                          : clip
                      ),
                    })));
                  }}
                  className="rounded-lg border border-slate-700 px-3 py-2 text-xs"
                >
                  Extend 5 sec
                </button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-500">Select a timeline clip to see its settings.</p>
          )}
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#101625] p-5">
          <div className="mb-4 flex items-center gap-2">
            <Volume2 className="text-violet-400" size={19} />
            <h3 className="font-semibold">Selected Track Settings</h3>
          </div>

          {selectedTrackData ? (
            <div className="space-y-4">
              <div>
                <p className="text-xs text-slate-500">TRACK</p>
                <p className="mt-1 font-semibold">{selectedTrackData.name}</p>
              </div>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-400">
                  Volume: {selectedTrackData.volume}%
                </span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={selectedTrackData.volume}
                  onChange={event => updateTrack(selectedTrackData.id, { volume: Number(event.target.value) })}
                  className="w-full accent-violet-500"
                />
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => updateTrack(selectedTrackData.id, { muted: !selectedTrackData.muted })}
                  className={`rounded-lg px-4 py-2 text-xs ${selectedTrackData.muted ? 'bg-red-500/20 text-red-300' : 'border border-slate-700'}`}
                >
                  {selectedTrackData.muted ? 'Unmute track' : 'Mute track'}
                </button>
                <button
                  onClick={() => updateTrack(selectedTrackData.id, { solo: !selectedTrackData.solo })}
                  className={`rounded-lg px-4 py-2 text-xs ${selectedTrackData.solo ? 'bg-yellow-500/20 text-yellow-300' : 'border border-slate-700'}`}
                >
                  {selectedTrackData.solo ? 'Unsolo track' : 'Solo track'}
                </button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-500">Select a track to adjust its settings.</p>
          )}
        </div>
      </section>

      <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
        <p className="text-sm font-medium text-amber-200">Prototype status</p>
        <p className="mt-1 text-xs leading-5 text-slate-400">
          This editor currently manages a visual timeline and project settings. Imported audio is not yet decoded or played in a real multitrack audio engine. Real-time playback, waveform editing, precise trimming, mixing and audio export will be connected during backend and audio-engine development.
        </p>
      </div>

      {notice && (
        <div className="fixed bottom-6 right-4 z-50 flex items-center gap-2 rounded-xl border border-violet-500/30 bg-[#1b1730] px-4 py-3 text-sm shadow-xl">
          <CheckCircle2 size={17} className="text-violet-400" />
          {notice}
        </div>
      )}
    </div>
  );
}
