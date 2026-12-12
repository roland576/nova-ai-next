
'use client';

import React, { useState } from 'react';

export interface MovieSettingsData {
  duration: string;
  sceneCount: string;
  aspectRatio: string;
  resolution: string;
  visualStyle: string;
  language: string;
  subtitles: boolean;
  frameRate: string;
  platform: string;
}

interface MovieSettingsProps {
  settings: MovieSettingsData;
  onSettingsChange: (settings: MovieSettingsData) => void;
}

export default function MovieSettings({
  settings,
  onSettingsChange,
}: MovieSettingsProps) {
  const updateSetting = <K extends keyof MovieSettingsData>(
    key: K,
    value: MovieSettingsData[K]
  ) => {
    onSettingsChange({
      ...settings,
      [key]: value,
    });
  };

  const settingOptions = [
    {
      title: 'Movie Duration',
      key: 'duration',
      options: ['30 seconds', '1 minute', '3 minutes', '5 minutes', '10 minutes', '15 minutes', '30 minutes', '60 minutes'],
    },
    {
      title: 'Number of Scenes',
      key: 'sceneCount',
      options: ['3 scenes', '5 scenes', '8 scenes', '10 scenes', '15 scenes', '20 scenes', '30 scenes'],
    },
    {
      title: 'Video Format',
      key: 'aspectRatio',
      options: ['16:9 Landscape', '9:16 Portrait', '1:1 Square', '4:5 Portrait', '21:9 Cinematic'],
    },
    {
      title: 'Video Resolution',
      key: 'resolution',
      options: ['720p HD', '1080p Full HD', '1440p QHD', '2160p 4K'],
    },
    {
      title: 'Visual Style',
      key: 'visualStyle',
      options: ['Cinematic Realism', 'Photorealistic', '3D Animation', '2D Cartoon', 'Anime-inspired', 'Comic Book', 'Documentary', 'Fantasy', 'Vintage Film'],
    },
    {
      title: 'Movie Language',
      key: 'language',
      options: ['English', 'Luganda', 'Swahili', 'French', 'Spanish', 'Arabic', 'Chinese', 'Other'],
    },
    {
      title: 'Frame Rate',
      key: 'frameRate',
      options: ['24 FPS', '25 FPS', '30 FPS', '50 FPS', '60 FPS'],
    },
    {
      title: 'Publishing Platform',
      key: 'platform',
      options: ['YouTube', 'TikTok', 'Instagram', 'Facebook', 'Website', 'Cinema', 'Custom'],
    },
  ] as const;

  return (
    <section className="w-full space-y-6 rounded-2xl border border-white/10 bg-[#101a2b] p-5 text-white">

      <div>
        <h2 className="text-xl font-bold">Movie Settings</h2>
        <p className="mt-2 text-sm text-slate-400">
          Configure the length, quality, appearance and publishing format of your movie.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {settingOptions.map((item) => (
          <div key={item.key}>
            <label className="mb-2 block text-sm font-semibold">
              {item.title}
            </label>

            <select
              value={settings[item.key]}
              onChange={(event) =>
                updateSetting(
                  item.key,
                  event.target.value as MovieSettingsData[typeof item.key]
                )
              }
              className="w-full rounded-xl border border-white/10 bg-[#0b1220] p-3 text-sm text-white outline-none focus:border-cyan-400"
            >
              {item.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-white/10 bg-[#0b1220] p-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold">Subtitles & Captions</h3>
            <p className="mt-1 text-xs text-slate-400">
              Include subtitles in the final movie.
            </p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={settings.subtitles}
            onClick={() =>
              updateSetting('subtitles', !settings.subtitles)
            }
            className={`relative h-7 w-12 rounded-full transition ${
              settings.subtitles ? 'bg-cyan-400' : 'bg-slate-600'
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${
                settings.subtitles ? 'left-6' : 'left-1'
              }`}
            />
          </button>
        </div>

        <p className="mt-3 text-xs text-slate-400">
          {settings.subtitles
            ? 'Subtitles are enabled.'
            : 'Subtitles are disabled.'}
        </p>
      </div>

      <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
        <h3 className="font-semibold text-cyan-300">
          Your Movie Configuration
        </h3>

        <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
          <div>
            <p className="text-slate-500">Duration</p>
            <p className="mt-1 text-white">{settings.duration}</p>
          </div>

          <div>
            <p className="text-slate-500">Scenes</p>
            <p className="mt-1 text-white">{settings.sceneCount}</p>
          </div>

          <div>
            <p className="text-slate-500">Format</p>
            <p className="mt-1 text-white">{settings.aspectRatio}</p>
          </div>

          <div>
            <p className="text-slate-500">Resolution</p>
            <p className="mt-1 text-white">{settings.resolution}</p>
          </div>

          <div>
            <p className="text-slate-500">Visual Style</p>
            <p className="mt-1 text-white">{settings.visualStyle}</p>
          </div>

          <div>
            <p className="text-slate-500">Language</p>
            <p className="mt-1 text-white">{settings.language}</p>
          </div>

          <div>
            <p className="text-slate-500">Frame Rate</p>
            <p className="mt-1 text-white">{settings.frameRate}</p>
          </div>

          <div>
            <p className="text-slate-500">Platform</p>
            <p className="mt-1 text-white">{settings.platform}</p>
          </div>
        </div>
      </div>

      <p className="text-xs leading-5 text-slate-500">
        These settings define the requested output. Actual rendering quality,
        supported duration and export formats will depend on the video-generation
        and rendering services connected to NOVA AI.
      </p>

    </section>
  );
}
