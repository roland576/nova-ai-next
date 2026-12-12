
'use client';

import React, { useState } from 'react';

interface MusicLibraryProps {
  selectedMusic: string[];
  onMusicChange: (music: string[]) => void;
}

const musicTracks = [
  { id: 'cinematic', name: 'Cinematic Score', icon: '🎬', category: 'Cinematic', license: 'AI-generated or licensed track' },
  { id: 'horror', name: 'Horror Atmosphere', icon: '👻', category: 'Horror', license: 'AI-generated or licensed track' },
  { id: 'suspense', name: 'Suspense & Tension', icon: '🌑', category: 'Suspense', license: 'AI-generated or licensed track' },
  { id: 'comedy', name: 'Comedy Music', icon: '😂', category: 'Comedy', license: 'AI-generated or licensed track' },
  { id: 'adventure', name: 'Adventure Music', icon: '🧭', category: 'Adventure', license: 'AI-generated or licensed track' },
  { id: 'romantic', name: 'Gentle Emotional Score', icon: '🎹', category: 'Drama', license: 'AI-generated or licensed track' },
  { id: 'action', name: 'Action Soundtrack', icon: '⚡', category: 'Action', license: 'AI-generated or licensed track' },
  { id: 'documentary', name: 'Documentary Background', icon: '🎧', category: 'Documentary', license: 'AI-generated or licensed track' },
  { id: 'ambient', name: 'Ambient Background', icon: '🌌', category: 'Ambient', license: 'AI-generated or licensed track' },
];

const soundEffects = [
  { id: 'rain', name: 'Rain', icon: '🌧️' },
  { id: 'thunder', name: 'Thunder', icon: '⛈️' },
  { id: 'wind', name: 'Wind', icon: '💨' },
  { id: 'footsteps', name: 'Footsteps', icon: '👣' },
  { id: 'explosion', name: 'Cinematic Impact', icon: '💥' },
  { id: 'birds', name: 'Birds & Nature', icon: '🐦' },
  { id: 'crowd', name: 'Crowd Atmosphere', icon: '👥' },
  { id: 'door', name: 'Door Sounds', icon: '🚪' },
];

export default function MusicLibrary({
  selectedMusic,
  onMusicChange,
}: MusicLibraryProps) {
  const [activeTab, setActiveTab] = useState('music');
  const [voiceStyle, setVoiceStyle] = useState('Natural');
  const [narration, setNarration] = useState('');
  const [uploadedAudio, setUploadedAudio] = useState<File[]>([]);

  const toggleSelection = (id: string) => {
    if (selectedMusic.includes(id)) {
      onMusicChange(selectedMusic.filter((item) => item !== id));
    } else {
      onMusicChange([...selectedMusic, id]);
    }
  };

  const handleAudioUpload = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(event.target.files || []);
    setUploadedAudio((previous) => [...previous, ...files]);
    event.target.value = '';
  };

  return (
    <section className="w-full space-y-6 rounded-2xl border border-white/10 bg-[#101a2b] p-5 text-white">

      <div>
        <h2 className="text-xl font-bold">Music & Sound Library</h2>
        <p className="mt-2 text-sm text-slate-400">
          Choose background music, sound effects and voiceover styles for your movie.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'music', label: '🎵 Music' },
          { id: 'effects', label: '🔊 Sound Effects' },
          { id: 'voice', label: '🎙️ Voiceovers' },
          { id: 'upload', label: '📁 My Audio' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-lg px-4 py-2 text-sm transition ${
              activeTab === tab.id
                ? 'bg-cyan-400 text-slate-950 font-semibold'
                : 'border border-white/10 bg-[#0b1220] text-slate-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'music' && (
        <div className="grid gap-3 sm:grid-cols-2">
          {musicTracks.map((track) => {
            const selected = selectedMusic.includes(track.id);

            return (
              <button
                key={track.id}
                type="button"
                onClick={() => toggleSelection(track.id)}
                aria-pressed={selected}
                className={`rounded-xl border p-4 text-left transition ${
                  selected
                    ? 'border-cyan-400 bg-cyan-400/10'
                    : 'border-white/10 bg-[#0b1220] hover:border-cyan-400/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{track.icon}</span>
                  {selected && <span className="text-cyan-300">✓ Selected</span>}
                </div>
                <h3 className="mt-3 text-sm font-semibold">{track.name}</h3>
                <p className="mt-1 text-xs text-slate-400">{track.category}</p>
                <p className="mt-2 text-xs text-slate-500">{track.license}</p>
              </button>
            );
          })}
        </div>
      )}

      {activeTab === 'effects' && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {soundEffects.map((effect) => {
            const selected = selectedMusic.includes(effect.id);

            return (
              <button
                key={effect.id}
                type="button"
                onClick={() => toggleSelection(effect.id)}
                aria-pressed={selected}
                className={`rounded-xl border p-4 text-center ${
                  selected
                    ? 'border-cyan-400 bg-cyan-400/10'
                    : 'border-white/10 bg-[#0b1220]'
                }`}
              >
                <span className="text-2xl">{effect.icon}</span>
                <p className="mt-2 text-xs font-medium">{effect.name}</p>
                {selected && (
                  <p className="mt-1 text-xs text-cyan-300">Selected</p>
                )}
              </button>
            );
          })}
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
              placeholder="Enter the words you want the narrator to speak..."
              className="w-full rounded-lg border border-white/10 bg-[#101a2b] p-3 text-sm text-white outline-none focus:border-cyan-400"
            />
          </div>

          <p className="text-xs text-slate-400">
            Voice generation will be connected to an AI voice provider later.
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
                  className="rounded-lg bg-[#101a2b] p-3 text-xs text-slate-300"
                >
                  🎵 {file.name}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
        <h3 className="font-semibold text-cyan-300">Audio Project Summary</h3>
        <p className="mt-2 text-sm text-slate-400">
          Selected music and effects: {selectedMusic.length}
        </p>
        <p className="mt-1 text-sm text-slate-400">
          Voice style: {voiceStyle}
        </p>
        <p className="mt-1 text-sm text-slate-400">
          Uploaded audio files: {uploadedAudio.length}
        </p>
      </div>

      <div className="rounded-xl border border-white/10 p-4">
        <h3 className="text-sm font-semibold">Music Licensing Notice</h3>
        <p className="mt-2 text-xs leading-5 text-slate-400">
          Before publishing a movie, confirm that every music track and sound
          effect has permission for your intended use. Use original AI-generated
          audio, public-domain recordings, or properly licensed tracks. Check
          the specific licence terms; a track is not automatically free to use
          commercially just because it is available in a library.
        </p>
      </div>

    </section>
  );
}
