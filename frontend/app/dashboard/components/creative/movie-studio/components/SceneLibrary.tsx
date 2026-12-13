
'use client';

import { useState } from 'react';
import type { SceneItem } from '../types/movie';

interface SceneLibraryProps {
  selectedScenes: SceneItem[];
  onScenesChange: (scenes: SceneItem[]) => void;
}

const sceneTemplates: SceneItem[] = [
  {
    id: 'school',
    title: 'School',
    description: 'A school environment with classrooms and learning spaces.',
    location: 'Education',
    duration: 30,
    transition: 'Fade',
  },
  {
    id: 'home',
    title: 'Home',
    description: 'A comfortable residential environment.',
    location: 'Indoor',
    duration: 30,
    transition: 'Fade',
  },
  {
    id: 'office',
    title: 'Office',
    description: 'A professional workplace with modern interiors.',
    location: 'Indoor',
    duration: 30,
    transition: 'Fade',
  },
  {
    id: 'city',
    title: 'Modern City',
    description: 'A modern city with buildings, roads and urban activity.',
    location: 'Urban',
    duration: 30,
    transition: 'Fade',
  },
  {
    id: 'village',
    title: 'Village',
    description: 'A peaceful village with traditional homes and surroundings.',
    location: 'Rural',
    duration: 30,
    transition: 'Fade',
  },
  {
    id: 'forest',
    title: 'Forest',
    description: 'A natural forest with trees and beautiful landscapes.',
    location: 'Nature',
    duration: 30,
    transition: 'Fade',
  },
  {
    id: 'beach',
    title: 'Beach',
    description: 'A scenic beach with sand, ocean and coastal views.',
    location: 'Nature',
    duration: 30,
    transition: 'Fade',
  },
  {
    id: 'mountains',
    title: 'Mountains',
    description: 'A mountain environment with dramatic landscapes.',
    location: 'Nature',
    duration: 30,
    transition: 'Fade',
  },
  {
    id: 'countryside',
    title: 'Countryside',
    description: 'Open fields, rural roads and natural scenery.',
    location: 'Nature',
    duration: 30,
    transition: 'Fade',
  },
  {
    id: 'historical',
    title: 'Historical World',
    description: 'A historical environment with traditional architecture.',
    location: 'Historical',
    duration: 30,
    transition: 'Fade',
  },
  {
    id: 'fantasy',
    title: 'Fantasy Kingdom',
    description: 'An imaginary kingdom with castles and magical scenery.',
    location: 'Fantasy',
    duration: 30,
    transition: 'Fade',
  },
  {
    id: 'space',
    title: 'Outer Space',
    description: 'A futuristic environment with planets and spacecraft.',
    location: 'Sci-Fi',
    duration: 30,
    transition: 'Fade',
  },
  {
    id: 'underwater',
    title: 'Underwater World',
    description: 'An underwater environment with marine life.',
    location: 'Fantasy',
    duration: 30,
    transition: 'Fade',
  },
  {
    id: 'stadium',
    title: 'Sports Stadium',
    description: 'A large stadium for sporting events and competitions.',
    location: 'Sports',
    duration: 30,
    transition: 'Fade',
  },
];

const sceneIcons: Record<string, string> = {
  school: '🏫',
  home: '🏠',
  office: '🏢',
  city: '🌆',
  village: '🏡',
  forest: '🌲',
  beach: '🏖️',
  mountains: '⛰️',
  countryside: '🌄',
  historical: '🏰',
  fantasy: '🐉',
  space: '🚀',
  underwater: '🌊',
  stadium: '🏟️',
};

export default function SceneLibrary({
  selectedScenes,
  onScenesChange,
}: SceneLibraryProps) {
  const [customScene, setCustomScene] = useState('');
  const [timeOfDay, setTimeOfDay] = useState('Daytime');
  const [weather, setWeather] = useState('Clear');
  const [description, setDescription] = useState('');

  const isSelected = (id: string) =>
    selectedScenes.some((scene) => scene.id === id);

  const toggleScene = (scene: SceneItem) => {
    if (isSelected(scene.id)) {
      onScenesChange(
        selectedScenes.filter((item) => item.id !== scene.id)
      );
    } else {
      onScenesChange([
        ...selectedScenes,
        {
          ...scene,
          description: `${scene.description} Time: ${timeOfDay}. Weather: ${weather}.`,
        },
      ]);
    }
  };

  const addCustomScene = () => {
    const name = customScene.trim();

    if (!name) return;

    const newScene: SceneItem = {
      id: `custom-${Date.now()}`,
      title: name,
      description:
        description.trim() || `A custom movie scene located at ${name}.`,
      location: 'Custom',
      duration: 30,
      transition: 'Fade',
    };

    onScenesChange([...selectedScenes, newScene]);
    setCustomScene('');
    setDescription('');
  };

  return (
    <section className="w-full space-y-6 rounded-2xl border border-white/10 bg-[#101a2b] p-5 text-white">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">Scene Library</h2>
          <p className="mt-2 text-sm text-slate-400">
            Choose the locations and environments for your movie.
          </p>
        </div>

        <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-2 text-xs text-cyan-300">
          {selectedScenes.length} Selected
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {sceneTemplates.map((scene) => {
          const selected = isSelected(scene.id);

          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => toggleScene(scene)}
              aria-pressed={selected}
              className={`rounded-xl border p-4 text-left transition ${
                selected
                  ? 'border-cyan-400 bg-cyan-400/10'
                  : 'border-white/10 bg-[#0b1220] hover:border-cyan-400/50'
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-3xl">
                  {sceneIcons[scene.id]}
                </span>
                {selected && (
                  <span className="text-cyan-300">✓</span>
                )}
              </div>

              <h3 className="text-sm font-bold">{scene.title}</h3>
              <p className="mt-1 text-xs text-slate-400">
                {scene.location}
              </p>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-white/10 bg-[#0b1220] p-4">
        <h3 className="mb-3 text-sm font-semibold">
          Scene Environment
        </h3>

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

      <div className="space-y-3 rounded-xl border border-white/10 bg-[#0b1220] p-4">
        <h3 className="text-sm font-semibold">Create a Custom Scene</h3>

        <input
          type="text"
          value={customScene}
          onChange={(event) => setCustomScene(event.target.value)}
          placeholder="Enter your scene location..."
          className="w-full rounded-xl border border-white/10 bg-[#101a2b] p-3 text-sm text-white outline-none focus:border-cyan-400"
        />

        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          rows={3}
          placeholder="Describe the environment, background, lighting and atmosphere..."
          className="w-full rounded-xl border border-white/10 bg-[#101a2b] p-3 text-sm text-white outline-none focus:border-cyan-400"
        />

        <button
          type="button"
          onClick={addCustomScene}
          disabled={!customScene.trim()}
          className="w-full rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
        >
          + Add Custom Scene
        </button>
      </div>

      <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
        <h3 className="font-semibold text-cyan-300">
          Selected Movie Scenes
        </h3>

        {selectedScenes.length === 0 ? (
          <p className="mt-2 text-sm text-slate-400">
            No scenes selected yet. Choose scenes above.
          </p>
        ) : (
          <div className="mt-3 space-y-2">
            {selectedScenes.map((scene, index) => (
              <div
                key={scene.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0b1220] p-3"
              >
                <div>
                  <p className="text-sm font-semibold">
                    {index + 1}. {scene.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {scene.location} · {scene.duration} seconds
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => toggleScene(scene)}
                  className="text-xs font-semibold text-red-300 hover:text-red-200"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        <p className="mt-3 text-xs text-slate-400">
          Environment: {timeOfDay} · Weather: {weather}
        </p>
      </div>

      <p className="text-xs leading-relaxed text-slate-500">
        Scene selection is saved in the movie project state. Actual scene
        image and video generation requires connected AI production services.
      </p>
    </section>
  );
}
