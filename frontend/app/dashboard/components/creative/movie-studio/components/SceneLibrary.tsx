
'use client';

import React, { useState } from 'react';

interface SceneLibraryProps {
  selectedScenes: string[];
  onScenesChange: (scenes: string[]) => void;
}

const scenes = [
  { id: 'school', name: 'School', icon: '🏫', type: 'Education' },
  { id: 'home', name: 'Home', icon: '🏠', type: 'Indoor' },
  { id: 'office', name: 'Office', icon: '🏢', type: 'Indoor' },
  { id: 'city', name: 'Modern City', icon: '🌆', type: 'Urban' },
  { id: 'village', name: 'Village', icon: '🏡', type: 'Rural' },
  { id: 'forest', name: 'Forest', icon: '🌲', type: 'Nature' },
  { id: 'beach', name: 'Beach', icon: '🏖️', type: 'Nature' },
  { id: 'mountains', name: 'Mountains', icon: '⛰️', type: 'Nature' },
  { id: 'countryside', name: 'Countryside', icon: '🌄', type: 'Nature' },
  { id: 'historical', name: 'Historical World', icon: '🏰', type: 'Historical' },
  { id: 'fantasy', name: 'Fantasy Kingdom', icon: '🐉', type: 'Fantasy' },
  { id: 'space', name: 'Outer Space', icon: '🚀', type: 'Sci-Fi' },
  { id: 'underwater', name: 'Underwater World', icon: '🌊', type: 'Fantasy' },
  { id: 'stadium', name: 'Sports Stadium', icon: '🏟️', type: 'Sports' },
  { id: 'custom', name: 'Custom Scene', icon: '✨', type: 'Custom' },
];

export default function SceneLibrary({
  selectedScenes,
  onScenesChange,
}: SceneLibraryProps) {
  const [customScene, setCustomScene] = useState('');
  const [timeOfDay, setTimeOfDay] = useState('Daytime');
  const [weather, setWeather] = useState('Clear');
  const [description, setDescription] = useState('');

  const toggleScene = (id: string) => {
    if (selectedScenes.includes(id)) {
      onScenesChange(selectedScenes.filter((scene) => scene !== id));
    } else {
      onScenesChange([...selectedScenes, id]);
    }
  };

  return (
    <section className="w-full space-y-6 rounded-2xl border border-white/10 bg-[#101a2b] p-5 text-white">

      <div>
        <h2 className="text-xl font-bold">Scene Library</h2>
        <p className="mt-2 text-sm text-slate-400">
          Choose the locations and environments where your movie takes place.
          You can select multiple scenes.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {scenes.map((scene) => {
          const selected = selectedScenes.includes(scene.id);

          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => toggleScene(scene.id)}
              aria-pressed={selected}
              className={`rounded-xl border p-4 text-left transition ${
                selected
                  ? 'border-cyan-400 bg-cyan-400/10'
                  : 'border-white/10 bg-[#0b1220] hover:border-cyan-400/50'
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-3xl">{scene.icon}</span>
                {selected && (
                  <span className="text-cyan-300">✓</span>
                )}
              </div>

              <h3 className="text-sm font-bold">{scene.name}</h3>
              <p className="mt-1 text-xs text-slate-400">{scene.type}</p>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-white/10 bg-[#0b1220] p-4">
        <h3 className="mb-3 text-sm font-semibold">Scene Environment</h3>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs text-slate-400">
              Time of Day
            </label>
            <select
              value={timeOfDay}
              onChange={(event) => setTimeOfDay(event.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#101a2b] p-3 text-sm text-white"
            >
              <option>Sunrise</option>
              <option>Daytime</option>
              <option>Sunset</option>
              <option>Night</option>
              <option>Midnight</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs text-slate-400">
              Weather
            </label>
            <select
              value={weather}
              onChange={(event) => setWeather(event.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#101a2b] p-3 text-sm text-white"
            >
              <option>Clear</option>
              <option>Cloudy</option>
              <option>Rainy</option>
              <option>Stormy</option>
              <option>Foggy</option>
              <option>Snowy</option>
            </select>
          </div>
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold">
          Custom Scene Name
        </label>
        <input
          type="text"
          value={customScene}
          onChange={(event) => setCustomScene(event.target.value)}
          placeholder="Enter your own scene location..."
          className="w-full rounded-xl border border-white/10 bg-[#0b1220] p-3 text-sm text-white outline-none focus:border-cyan-400"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold">
          Scene Description
        </label>
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          rows={4}
          placeholder="Describe the environment, background, lighting and atmosphere..."
          className="w-full rounded-xl border border-white/10 bg-[#0b1220] p-4 text-sm text-white outline-none focus:border-cyan-400"
        />
      </div>

      <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
        <p className="text-sm font-semibold text-cyan-300">
          Scene Selection Summary
        </p>
        <p className="mt-2 text-xs text-slate-400">
          Selected scenes: {selectedScenes.length}
        </p>
        <p className="mt-1 text-xs text-slate-400">
          Time: {timeOfDay} · Weather: {weather}
        </p>
        {customScene && (
          <p className="mt-1 text-xs text-slate-400">
            Custom location: {customScene}
          </p>
        )}
      </div>

    </section>
  );
}
