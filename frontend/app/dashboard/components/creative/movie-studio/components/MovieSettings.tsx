
'use client';

import type {
  MovieSettings as MovieSettingsType,
  AspectRatio,
  VideoQuality,
} from '../types/movie';

interface MovieSettingsProps {
  settings: MovieSettingsType;
  onSettingsChange: (settings: MovieSettingsType) => void;
}

const durationOptions = [
  { label: '30 seconds', value: 30 },
  { label: '1 minute', value: 60 },
  { label: '3 minutes', value: 180 },
  { label: '5 minutes', value: 300 },
  { label: '10 minutes', value: 600 },
  { label: '15 minutes', value: 900 },
  { label: '30 minutes', value: 1800 },
  { label: '60 minutes', value: 3600 },
];

const aspectRatioOptions: {
  label: string;
  value: AspectRatio;
}[] = [
  { label: '16:9 — Landscape', value: '16:9' },
  { label: '9:16 — Portrait', value: '9:16' },
  { label: '1:1 — Square', value: '1:1' },
  { label: '4:3 — Classic', value: '4:3' },
];

const qualityOptions: VideoQuality[] = [
  '720p Draft',
  '1080p HD',
  '4K Cinema',
];

export default function MovieSettings({
  settings,
  onSettingsChange,
}: MovieSettingsProps) {
  const updateSetting = <K extends keyof MovieSettingsType>(
    key: K,
    value: MovieSettingsType[K]
  ) => {
    onSettingsChange({
      ...settings,
      [key]: value,
    });
  };

  const selectedDuration =
    durationOptions.find(
      (option) => option.value === settings.duration
    )?.label ?? `${settings.duration} seconds`;

  return (
    <section className="w-full space-y-6 rounded-2xl border border-white/10 bg-[#101a2b] p-5 text-white">
      <div>
        <h2 className="text-xl font-bold">
          Movie Settings
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Configure your movie length, video format and production quality.
        </p>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-semibold">
          Movie Duration
        </label>

        <select
          value={settings.duration}
          onChange={(event) =>
            updateSetting('duration', Number(event.target.value))
          }
          className="w-full rounded-xl border border-white/10 bg-[#0b1220] p-3 text-sm text-white outline-none focus:border-cyan-400"
        >
          {durationOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-3">
        <label className="block text-sm font-semibold">
          Video Aspect Ratio
        </label>

        <div className="grid grid-cols-2 gap-3">
          {aspectRatioOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() =>
                updateSetting('aspectRatio', option.value)
              }
              aria-pressed={settings.aspectRatio === option.value}
              className={`rounded-xl border p-4 text-left text-sm transition ${
                settings.aspectRatio === option.value
                  ? 'border-cyan-400 bg-cyan-400/10 text-cyan-300'
                  : 'border-white/10 bg-[#0b1220] text-slate-300 hover:border-cyan-400/50'
              }`}
            >
              <span className="block font-semibold">
                {option.value}
              </span>
              <span className="mt-1 block text-xs text-slate-400">
                {option.label.split('—')[1]}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <label className="block text-sm font-semibold">
          Video Quality
        </label>

        <div className="grid gap-3">
          {qualityOptions.map((quality) => (
            <button
              key={quality}
              type="button"
              onClick={() => updateSetting('quality', quality)}
              aria-pressed={settings.quality === quality}
              className={`flex items-center justify-between rounded-xl border p-4 text-left transition ${
                settings.quality === quality
                  ? 'border-cyan-400 bg-cyan-400/10 text-cyan-300'
                  : 'border-white/10 bg-[#0b1220] text-slate-300 hover:border-cyan-400/50'
              }`}
            >
              <span className="font-semibold">{quality}</span>

              {settings.quality === quality && (
                <span className="text-xs">Selected ✓</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
        <h3 className="font-semibold text-cyan-300">
          Your Movie Configuration
        </h3>

        <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-xs text-slate-500">Duration</p>
            <p className="mt-1 font-medium">{selectedDuration}</p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Aspect Ratio</p>
            <p className="mt-1 font-medium">{settings.aspectRatio}</p>
          </div>

          <div className="col-span-2">
            <p className="text-xs text-slate-500">Quality</p>
            <p className="mt-1 font-medium">{settings.quality}</p>
          </div>
        </div>
      </div>

      <p className="text-xs leading-5 text-slate-500">
        Actual video quality and supported duration depend on the
        video-generation and rendering services connected to NOVA AI.
      </p>
    </section>
  );
}
