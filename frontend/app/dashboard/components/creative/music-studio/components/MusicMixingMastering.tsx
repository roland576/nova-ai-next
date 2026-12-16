
'use client';

import React, { useState } from 'react';
import {
  SlidersHorizontal,
  Volume2,
  Headphones,
  AudioWaveform,
  RotateCcw,
  CheckCircle2,
  Music2,
  Mic2,
  Settings2,
  Sparkles
} from 'lucide-react';

type Channel = {
  id: string;
  name: string;
  icon: 'music' | 'mic' | 'wave';
  volume: number;
  pan: number;
  muted: boolean;
  solo: boolean;
};

const initialChannels: Channel[] = [
  { id: 'drums', name: 'Drums', icon: 'music', volume: 80, pan: 0, muted: false, solo: false },
  { id: 'bass', name: 'Bass', icon: 'wave', volume: 75, pan: 0, muted: false, solo: false },
  { id: 'melody', name: 'Melody', icon: 'music', volume: 70, pan: 10, muted: false, solo: false },
  { id: 'vocals', name: 'Vocals', icon: 'mic', volume: 85, pan: 0, muted: false, solo: false },
  { id: 'effects', name: 'Effects', icon: 'wave', volume: 55, pan: -10, muted: false, solo: false }
];

const presets = [
  'Balanced Studio',
  'Afrobeats',
  'Amapiano',
  'Hip Hop',
  'R&B',
  'Gospel',
  'Pop',
  'Custom'
];

export default function MusicMixingMastering() {
  const [channels, setChannels] = useState(initialChannels);
  const [preset, setPreset] = useState('Balanced Studio');
  const [masterVolume, setMasterVolume] = useState(85);
  const [lowEQ, setLowEQ] = useState(50);
  const [midEQ, setMidEQ] = useState(50);
  const [highEQ, setHighEQ] = useState(50);
  const [reverb, setReverb] = useState(20);
  const [compression, setCompression] = useState(35);
  const [limiter, setLimiter] = useState(true);
  const [stereo, setStereo] = useState(true);
  const [saved, setSaved] = useState(false);

  const updateChannel = (id: string, changes: Partial<Channel>) => {
    setChannels(current =>
      current.map(channel =>
        channel.id === id ? { ...channel, ...changes } : channel
      )
    );
    setSaved(false);
  };

  const resetMixer = () => {
    setChannels(initialChannels);
    setPreset('Balanced Studio');
    setMasterVolume(85);
    setLowEQ(50);
    setMidEQ(50);
    setHighEQ(50);
    setReverb(20);
    setCompression(35);
    setLimiter(true);
    setStereo(true);
    setSaved(false);
  };

  const saveMix = () => {
    try {
      localStorage.setItem('nova-music-mix', JSON.stringify({
        channels,
        preset,
        masterVolume,
        lowEQ,
        midEQ,
        highEQ,
        reverb,
        compression,
        limiter,
        stereo
      }));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  };

  const ChannelIcon = ({ type }: { type: Channel['icon'] }) => {
    if (type === 'mic') return <Mic2 size={20} />;
    if (type === 'wave') return <AudioWaveform size={20} />;
    return <Music2 size={20} />;
  };

  const SliderControl = ({
    label,
    value,
    onChange,
    min = 0,
    max = 100,
    suffix = '%'
  }: {
    label: string;
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    suffix?: string;
  }) => (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-sm text-slate-300">{label}</span>
        <span className="text-sm font-semibold text-violet-300">
          {value}{suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={event => onChange(Number(event.target.value))}
        className="w-full cursor-pointer accent-violet-500"
      />
    </div>
  );

  return (
    <div className="min-h-screen space-y-7 bg-[#080b14] px-4 py-7 text-white md:px-8">

      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="mb-3 flex items-center gap-2 text-sm text-violet-300">
            <SlidersHorizontal size={17} />
            Music Studio / Mixing & Mastering
          </div>
          <h1 className="text-2xl font-bold md:text-3xl">
            Mixing & Mastering
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Control individual music tracks, adjust sound levels and prepare
            your mix with studio production preferences.
          </p>
        </div>

        <button
          onClick={resetMixer}
          className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5"
        >
          <RotateCcw size={16} />
          Reset mixer
        </button>
      </header>

      {/* Preset */}
      <section className="rounded-2xl border border-white/10 bg-[#101526] p-5">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-xl bg-violet-500/15 p-3 text-violet-300">
            <Sparkles size={21} />
          </div>
          <div>
            <h2 className="font-semibold">Mixing Presets</h2>
            <p className="text-xs text-slate-400">
              Choose a starting production style.
            </p>
          </div>
        </div>

        <select
          value={preset}
          onChange={event => {
            setPreset(event.target.value);
            setSaved(false);
          }}
          className="w-full rounded-xl border border-white/10 bg-[#0b1020] px-4 py-3 text-sm text-white outline-none focus:border-violet-400"
        >
          {presets.map(item => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </section>

      {/* Mixer channels */}
      <section className="rounded-2xl border border-white/10 bg-[#101526] p-5 md:p-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-sky-500/15 p-3 text-sky-300">
            <AudioWaveform size={22} />
          </div>
          <div>
            <h2 className="font-semibold">Track Mixer</h2>
            <p className="text-xs text-slate-400">
              Adjust the volume and stereo position of each track.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {channels.map(channel => (
            <div
              key={channel.id}
              className={`rounded-2xl border p-4 ${
                channel.muted
                  ? 'border-red-400/20 bg-red-500/5'
                  : 'border-white/10 bg-[#0b1020]'
              }`}
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-violet-500/15 p-3 text-violet-300">
                    <ChannelIcon type={channel.icon} />
                  </div>
                  <div>
                    <h3 className="font-semibold">{channel.name}</h3>
                    <p className="text-xs text-slate-500">Audio channel</p>
                  </div>
                </div>
                <span className="text-xs text-slate-500">
                  {channel.muted ? 'Muted' : 'Active'}
                </span>
              </div>

              <div className="space-y-5">
                <SliderControl
                  label="Volume"
                  value={channel.volume}
                  onChange={value => updateChannel(channel.id, { volume: value })}
                />

                <SliderControl
                  label="Pan"
                  value={channel.pan}
                  min={-100}
                  max={100}
                  suffix=""
                  onChange={value => updateChannel(channel.id, { pan: value })}
                />

                <div className="flex items-center justify-between border-t border-white/5 pt-4">
                  <button
                    onClick={() => updateChannel(channel.id, {
                      muted: !channel.muted
                    })}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold ${
                      channel.muted
                        ? 'bg-red-500/20 text-red-300'
                        : 'border border-white/10 text-slate-300'
                    }`}
                  >
                    Mute
                  </button>

                  <button
                    onClick={() => updateChannel(channel.id, {
                      solo: !channel.solo
                    })}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold ${
                      channel.solo
                        ? 'bg-violet-500/25 text-violet-200'
                        : 'border border-white/10 text-slate-300'
                    }`}
                  >
                    Solo
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Equalizer */}
      <section className="rounded-2xl border border-white/10 bg-[#101526] p-5 md:p-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-sky-500/15 p-3 text-sky-300">
            <Settings2 size={22} />
          </div>
          <div>
            <h2 className="font-semibold">Equalizer (EQ)</h2>
            <p className="text-xs text-slate-400">
              Set your preferred low, middle and high frequency levels.
            </p>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          <SliderControl label="Low frequencies" value={lowEQ} onChange={setLowEQ} />
          <SliderControl label="Mid frequencies" value={midEQ} onChange={setMidEQ} />
          <SliderControl label="High frequencies" value={highEQ} onChange={setHighEQ} />
        </div>
      </section>

      {/* Effects */}
      <section className="rounded-2xl border border-white/10 bg-[#101526] p-5 md:p-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-violet-500/15 p-3 text-violet-300">
            <Headphones size={22} />
          </div>
          <div>
            <h2 className="font-semibold">Audio Effects</h2>
            <p className="text-xs text-slate-400">
              Configure your preferred effects settings.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <SliderControl label="Reverb" value={reverb} onChange={setReverb} />
          <SliderControl label="Compression" value={compression} onChange={setCompression} />
        </div>
      </section>

      {/* Master controls */}
      <section className="rounded-2xl border border-violet-400/20 bg-violet-500/5 p-5 md:p-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-violet-500/15 p-3 text-violet-300">
            <Volume2 size={22} />
          </div>
          <div>
            <h2 className="font-semibold">Master Controls</h2>
            <p className="text-xs text-slate-400">
              Configure the overall mix output preferences.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <SliderControl
            label="Master volume"
            value={masterVolume}
            onChange={value => {
              setMasterVolume(value);
              setSaved(false);
            }}
          />

          <label className="flex items-center justify-between gap-4 border-t border-white/10 pt-4">
            <div>
              <div className="text-sm font-medium">Limiter</div>
              <div className="mt-1 text-xs text-slate-500">
                Save this preference for mastering.
              </div>
            </div>
            <input
              type="checkbox"
              checked={limiter}
              onChange={event => {
                setLimiter(event.target.checked);
                setSaved(false);
              }}
              className="h-5 w-5 accent-violet-500"
            />
          </label>

          <label className="flex items-center justify-between gap-4 border-t border-white/10 pt-4">
            <div>
              <div className="text-sm font-medium">Stereo output</div>
              <div className="mt-1 text-xs text-slate-500">
                Save stereo output as your preferred setting.
              </div>
            </div>
            <input
              type="checkbox"
              checked={stereo}
              onChange={event => {
                setStereo(event.target.checked);
                setSaved(false);
              }}
              className="h-5 w-5 accent-violet-500"
            />
          </label>
        </div>
      </section>

      {/* Save settings */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#101526] p-5">
        <div>
          <h3 className="font-semibold">Save mixing preferences</h3>
          <p className="mt-1 text-xs text-slate-400">
            Store your current mixer configuration on this device.
          </p>
        </div>

        <button
          onClick={saveMix}
          className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold hover:bg-violet-500"
        >
          <CheckCircle2 className="mr-2 inline" size={17} />
          Save mix settings
        </button>
      </div>

      {saved && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-500/10 p-4 text-sm text-emerald-300">
          <CheckCircle2 size={18} />
          Mixing preferences saved on this device.
        </div>
      )}

      <div className="rounded-xl border border-sky-400/15 bg-sky-500/5 p-4 text-xs leading-5 text-slate-400">
        These controls currently save mixing preferences in your browser.
        Actual audio processing, real-time effects, track rendering and
        mastering will require the NOVA AI audio-processing backend.
      </div>
    </div>
  );
}
