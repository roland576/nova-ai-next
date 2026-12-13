
'use client';

import { useState } from 'react';
import type { ChangeEvent } from 'react';
import type { MusicTrack } from '../types/movie';

interface MusicLibraryProps {
  selectedMusic: MusicTrack[];
  onMusicChange: (music: MusicTrack[]) => void;
}

const musicTracks: MusicTrack[] = [
  {
    id: 'cinematic',
    title: 'Cinematic Score',
    category: 'Cinematic',
    description: 'Epic background music for movie storytelling.',
    license: 'Use only with verified licensing.',
    canUseCommercially: false,
  },
  {
    id: 'horror',
    title: 'Horror Atmosphere',
    category: 'Horror',
    description: 'Atmospheric music for suspenseful scenes.',
    license: 'Use only with verified licensing.',
    canUseCommercially: false,
  },
  {
    id: 'suspense',
    title: 'Suspense and Tension',
    category: 'Suspense',
    description: 'Build anticipation and dramatic moments.',
    license: 'Use only with verified licensing.',
    canUseCommercially: false,
  },
  {
    id: 'comedy',
    title: 'Comedy Music',
    category: 'Comedy',
    description: 'Light-hearted music for entertaining scenes.',
    license: 'Use only with verified licensing.',
    canUseCommercially: false,
  },
  {
    id: 'adventure',
    title: 'Adventure Music',
    category: 'Adventure',
    description: 'Music for exploration and discovery.',
    license: 'Use only with verified licensing.',
    canUseCommercially: false,
  },
  {
    id: 'emotional',
    title: 'Emotional Score',
    category: 'Drama',
    description: 'Expressive music for meaningful moments.',
    license: 'Use only with verified licensing.',
    canUseCommercially: false,
  },
  {
    id: 'action',
    title: 'Action Soundtrack',
    category: 'Action',
    description: 'Energetic background music for action scenes.',
    license: 'Use only with verified licensing.',
    canUseCommercially: false,
  },
  {
    id: 'documentary',
    title: 'Documentary Background',
    category: 'Documentary',
    description: 'Subtle music for informative storytelling.',
    license: 'Use only with verified licensing.',
    canUseCommercially: false,
  },
  {
    id: 'ambient',
    title: 'Ambient Background',
    category: 'Ambient',
    description: 'Soft atmospheric background sound.',
    license: 'Use only with verified licensing.',
    canUseCommercially: false,
  },
];

const soundEffects: MusicTrack[] = [
  { id: 'rain', title: 'Rain', category: 'Sound Effect', description: 'Rainfall ambience.' },
  { id: 'thunder', title: 'Thunder', category: 'Sound Effect', description: 'Thunderstorm ambience.' },
  { id: 'wind', title: 'Wind', category: 'Sound Effect', description: 'Natural wind ambience.' },
  { id: 'footsteps', title: 'Footsteps', category: 'Sound Effect', description: 'Walking sound effect.' },
  { id: 'impact', title: 'Cinematic Impact', category: 'Sound Effect', description: 'A dramatic cinematic impact.' },
  { id: 'birds', title: 'Birds and Nature', category: 'Sound Effect', description: 'Bird calls and natural ambience.' },
  { id: 'crowd', title: 'Crowd Atmosphere', category: 'Sound Effect', description: 'Background crowd ambience.' },
  { id: 'door', title: 'Door Sounds', category: 'Sound Effect', description: 'Door opening and closing sounds.' },
];

const tabs = [
  { id: 'music', label: '🎵 Music' },
  { id: 'effects', label: '🔊 Sound Effects' },
  { id: 'voice', label: '🎙️ Voiceovers' },
  { id: 'upload', label: '📁 My Audio' },
];

export default function MusicLibrary({
  selectedMusic,
  onMusicChange,
}: MusicLibraryProps) {
  const [activeTab, setActiveTab] = useState('music');
  const [voiceStyle, setVoiceStyle] = useState('Natural');
  const [narration, setNarration] = useState('');
  const [uploadedAudio, setUploadedAudio] = useState<File[]>([]);

  const isSelected = (id: string) =>
    selectedMusic.some((track) => track.id === id);

  const toggleTrack = (track: MusicTrack) => {
    if (isSelected(track.id)) {
      onMusicChange(
        selectedMusic.filter((item) => item.id !== track.id)
      );
    } else {
      onMusicChange([...selectedMusic, track]);
    }
  };

  const handleAudioUpload = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(event.target.files ?? []);
    setUploadedAudio((previous) => [...previous, ...files]);
    event.target.value = '';
  };

  const removeAudio = (index: number) => {
    setUploadedAudio((previous) =>
      previous.filter((_, fileIndex) => fileIndex !== index)
    );
  };

  const renderTrack = (track: MusicTrack, icon: string) => {
    const selected = isSelected(track.id);

    return (
      <button
        key={track.id}
        type="button"
        onClick={() => toggleTrack(track)}
        aria-pressed={selected}
        className={`rounded-xl border p-4 text-left transition ${
          selected
            ? 'border-cyan-400 bg-cyan-400/10'
            : 'border-white/10 bg-[#0b1220] hover:border-cyan-400/50'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-2xl">{icon}</span>
          {selected && (
            <span className="text-xs font-semibold text-cyan-300">
              ✓ Selected
            </span>
          )}
        </div>

        <h3 className="mt-3 text-sm font-semibold">{track.title}</h3>
        <p className="mt-1 text-xs text-slate-400">{track.category}</p>
        <p className="mt-2 text-xs leading-relaxed text-slate-500">
          {track.description}
        </p>
      </button>
    );
  };

  return (
    <section className="w-full space-y-6 rounded-2xl border border-white/10 bg-[#101a2b] p-5 text-white">
      <div>
        <h2 className="text-xl font-bold">Music and Sound Library</h2>
        <p className="mt-2 text-sm text-slate-400">
          Choose music, sound effects, voiceovers and audio files for your movie.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            aria-pressed={activeTab === tab.id}
            className={`rounded-lg px-4 py-2 text-sm transition ${
              activeTab === tab.id
                ? 'bg-cyan-400 font-semibold text-slate-950'
                : 'border border-white/10 bg-[#0b1220] text-slate-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'music' && (
        <div className="grid gap-3 sm:grid-cols-2">
          {musicTracks.map((track) => renderTrack(track, '🎵'))}
        </div>
      )}

      {activeTab === 'effects' && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {soundEffects.map((effect) => renderTrack(effect, '🔊'))}
        </div>
      )}

      {activeTab === 'voice' && (
        <div className="space-y-4 rounded-xl border border-white/10 bg-[#0b1220] p-4">
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Voice Style
            </label>
            <select
              value={voiceStyle}
              onChange={(event) => setVoiceStyle(event.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#101a2b] p-3 text-sm text-white"
            >
              <option>Natural</option>
              <option>Professional Narrator</option>
              <option>Documentary Narrator</option>
              <option>Energetic</option>
              <option>Calm</option>
              <option>Dramatic</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Narration Script
            </label>
            <textarea
              value={narration}
              onChange={(event) => setNarration(event.target.value)}
              rows={5}
              maxLength={10000}
              placeholder="Enter the words you want the narrator to speak..."
              className="w-full rounded-lg border border-white/10 bg-[#101a2b] p-3 text-sm text-white outline-none focus:border-cyan-400"
            />
            <p className="mt-1 text-right text-xs text-slate-500">
              {narration.length}/10000
            </p>
          </div>

          <p className="text-xs text-slate-400">
            Actual voice generation requires a connected AI voice provider.
          </p>
        </div>
      )}

      {activeTab === 'upload' && (
        <div className="rounded-xl border border-dashed border-cyan-400/40 bg-[#0b1220] p-6 text-center">
          <div className="text-4xl">🎧</div>
          <h3 className="mt-3 font-semibold">Upload Your Audio</h3>
          <p className="mt-2 text-xs text-slate-400">
            Select music, narration or sound effects from your device.
          </p>

          <label className="mt-4 inline-block cursor-pointer rounded-lg bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950">
            Choose Audio Files
            <input
              type="file"
              accept="audio/*"
              multiple
              onChange={handleAudioUpload}
              className="hidden"
            />
          </label>

          {uploadedAudio.length > 0 && (
            <div className="mt-5 space-y-2 text-left">
              <p className="text-sm font-semibold">Selected Files</p>

              {uploadedAudio.map((file, index) => (
                <div
                  key={`${file.name}-${index}`}
                  className="flex items-center justify-between gap-3 rounded-lg bg-[#101a2b] p-3"
                >
                  <span className="min-w-0 truncate text-xs text-slate-300">
                    🎵 {file.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeAudio(index)}
                    className="shrink-0 text-xs text-red-300"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
        <h3 className="font-semibold text-cyan-300">Audio Project Summary</h3>

        <p className="mt-2 text-sm text-slate-400">
          Selected music and sound effects: {selectedMusic.length}
        </p>

        <p className="mt-1 text-sm text-slate-400">
          Voice style: {voiceStyle}
        </p>

        <p className="mt-1 text-sm text-slate-400">
          Narration script: {narration ? 'Added' : 'Not added'}
        </p>

        <p className="mt-1 text-sm text-slate-400">
          Uploaded audio files: {uploadedAudio.length}
        </p>

        {selectedMusic.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {selectedMusic.map((track) => (
              <span
                key={track.id}
                className="rounded-full border border-cyan-400/30 px-3 py-1 text-xs text-cyan-200"
              >
                {track.title}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-xl border border-white/10 p-4">
        <h3 className="text-sm font-semibold">Music Licensing Notice</h3>
        <p className="mt-2 text-xs leading-5 text-slate-400">
          Confirm the licence and commercial-use permissions for every
          recording before publishing. Use original audio, public-domain
          recordings or properly licensed tracks.
        </p>
      </div>
    </section>
  );
}
