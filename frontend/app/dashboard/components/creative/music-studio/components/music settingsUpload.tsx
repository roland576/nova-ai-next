
'use client';

import React, { useRef, useState } from 'react';
import {
  Settings,
  UploadCloud,
  FileAudio,
  Music2,
  Volume2,
  SlidersHorizontal,
  Download,
  Trash2,
  Search,
  CheckCircle2,
  X,
  HardDrive,
  Headphones,
  AudioWaveform,
  Save,
  Info,
  File
} from 'lucide-react';

type AudioFile = {
  id: string;
  name: string;
  size: number;
  type: string;
  date: string;
  file: File;
};

export default function MusicSettingsUpload() {
  const inputRef = useRef<HTMLInputElement>(null);

  const [files, setFiles] = useState<AudioFile[]>([]);
  const [search, setSearch] = useState('');
  const [quality, setQuality] = useState('High');
  const [format, setFormat] = useState('WAV');
  const [sampleRate, setSampleRate] = useState('44100 Hz');
  const [bitDepth, setBitDepth] = useState('24-bit');
  const [defaultGenre, setDefaultGenre] = useState('Afrobeats');
  const [defaultTempo, setDefaultTempo] = useState('Medium');
  const [masterVolume, setMasterVolume] = useState(80);
  const [autoSave, setAutoSave] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [message, setMessage] = useState('');

  const showMessage = (text: string) => {
    setMessage(text);
    window.setTimeout(() => setMessage(''), 3000);
  };

  const uploadFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files || []);

    if (!selected.length) return;

    const validFiles = selected.filter(file =>
      file.type.startsWith('audio/') ||
      /\.(mp3|wav|ogg|m4a|aac|flac|webm)$/i.test(file.name)
    );

    if (!validFiles.length) {
      showMessage('Please select a supported audio file.');
      return;
    }

    const newFiles: AudioFile[] = validFiles.map(file => ({
      id: `${Date.now()}-${Math.random()}`,
      name: file.name,
      size: file.size,
      type: file.type || 'Audio file',
      date: new Date().toLocaleString(),
      file
    }));

    setFiles(current => [...newFiles, ...current]);
    showMessage(`${newFiles.length} audio file(s) added.`);
    event.target.value = '';
  };

  const removeFile = (id: string) => {
    setFiles(current => current.filter(file => file.id !== id));
    showMessage('File removed from this session.');
  };

  const downloadFile = (file: AudioFile) => {
    const url = URL.createObjectURL(file.file);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    link.click();
    URL.revokeObjectURL(url);
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const filteredFiles = files.filter(file =>
    file.name.toLowerCase().includes(search.toLowerCase())
  );

  const saveSettings = () => {
    try {
      localStorage.setItem('nova-music-settings', JSON.stringify({
        quality,
        format,
        sampleRate,
        bitDepth,
        defaultGenre,
        defaultTempo,
        masterVolume,
        autoSave,
        notifications
      }));
      showMessage('Music settings saved on this device.');
    } catch {
      showMessage('Could not save settings on this device.');
    }
  };

  const SettingSelect = ({
    label,
    value,
    options,
    onChange
  }: {
    label: string;
    value: string;
    options: string[];
    onChange: (value: string) => void;
  }) => (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-300">{label}</span>
      <select
        value={value}
        onChange={event => onChange(event.target.value)}
        className="w-full rounded-xl border border-white/10 bg-[#0b1020] px-3 py-3 text-sm text-white outline-none focus:border-violet-400"
      >
        {options.map(option => <option key={option}>{option}</option>)}
      </select>
    </label>
  );

  return (
    <div className="min-h-screen bg-[#080b14] text-white">
      <div className="mx-auto max-w-7xl space-y-8 px-4 py-7 md:px-8">

        <header>
          <div className="mb-3 flex items-center gap-2 text-sm text-violet-300">
            <Settings size={17} />
            Music Studio / Settings & Uploads
          </div>
          <h1 className="text-2xl font-bold md:text-3xl">
            Music Settings & Upload Centre
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Manage your audio files, configure music preferences and prepare
            your production settings.
          </p>
        </header>

        {/* Upload centre */}
        <section className="rounded-2xl border border-white/10 bg-[#101526] p-5 md:p-7">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-violet-500/15 p-3 text-violet-300">
              <UploadCloud size={23} />
            </div>
            <div>
              <h2 className="font-semibold">Audio Upload Centre</h2>
              <p className="text-xs text-slate-400">Add reference tracks and audio recordings.</p>
            </div>
          </div>

          <input
            ref={inputRef}
            type="file"
            accept="audio/*,.mp3,.wav,.ogg,.m4a,.aac,.flac,.webm"
            multiple
            onChange={uploadFiles}
            className="hidden"
          />

          <button
            onClick={() => inputRef.current?.click()}
            className="flex min-h-44 w-full flex-col items-center justify-center rounded-2xl border border-dashed border-violet-400/40 bg-violet-500/5 p-6 text-center transition hover:bg-violet-500/10"
          >
            <div className="mb-3 rounded-full bg-violet-500/15 p-4 text-violet-300">
              <UploadCloud size={30} />
            </div>
            <span className="font-semibold">Select audio files</span>
            <span className="mt-2 text-xs text-slate-400">
              MP3, WAV, OGG, M4A, AAC, FLAC and WEBM
            </span>
            <span className="mt-4 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold">
              Browse device
            </span>
          </button>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-[#0b1020] p-4">
              <FileAudio className="mb-2 text-violet-300" size={20} />
              <div className="text-xl font-bold">{files.length}</div>
              <div className="text-xs text-slate-500">Uploaded files</div>
            </div>
            <div className="rounded-xl bg-[#0b1020] p-4">
              <HardDrive className="mb-2 text-sky-300" size={20} />
              <div className="text-xl font-bold">
                {formatSize(files.reduce((sum, file) => sum + file.size, 0))}
              </div>
              <div className="text-xs text-slate-500">Total file size</div>
            </div>
            <div className="rounded-xl bg-[#0b1020] p-4">
              <CheckCircle2 className="mb-2 text-emerald-300" size={20} />
              <div className="text-xl font-bold">Ready</div>
              <div className="text-xs text-slate-500">Local file selection</div>
            </div>
          </div>
        </section>

        {/* File management */}
        <section className="rounded-2xl border border-white/10 bg-[#101526] p-5 md:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold">Your Audio Files</h2>
              <p className="mt-1 text-xs text-slate-400">Manage files selected in this session.</p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-3 text-slate-500" size={17} />
              <input
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Search files..."
                className="w-full rounded-xl border border-white/10 bg-[#0b1020] py-2.5 pl-9 pr-3 text-sm outline-none focus:border-violet-400"
              />
            </div>
          </div>

          {filteredFiles.length === 0 ? (
            <div className="rounded-xl border border-white/5 bg-[#0b1020] p-9 text-center">
              <FileAudio className="mx-auto mb-3 text-slate-600" size={32} />
              <p className="text-sm text-slate-400">No audio files added yet.</p>
              <p className="mt-1 text-xs text-slate-600">Your selected files will appear here.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredFiles.map(file => (
                <div key={file.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/5 bg-[#0b1020] p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="rounded-lg bg-violet-500/15 p-3 text-violet-300">
                      <Music2 size={20} />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium">{file.name}</div>
                      <div className="mt-1 text-xs text-slate-500">
                        {formatSize(file.size)} · {file.date}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => downloadFile(file)} title="Download file" className="rounded-lg border border-white/10 p-2 text-slate-300 hover:bg-white/5">
                      <Download size={17} />
                    </button>
                    <button onClick={() => removeFile(file.id)} title="Remove file" className="rounded-lg border border-white/10 p-2 text-red-300 hover:bg-red-500/10">
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Production settings */}
        <section className="rounded-2xl border border-white/10 bg-[#101526] p-5 md:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-sky-500/15 p-3 text-sky-300">
              <SlidersHorizontal size={22} />
            </div>
            <div>
              <h2 className="font-semibold">Production Preferences</h2>
              <p className="text-xs text-slate-400">Configure your default music settings.</p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <SettingSelect label="Audio quality" value={quality} onChange={setQuality} options={['Standard', 'High', 'Ultra']} />
            <SettingSelect label="Export format" value={format} onChange={setFormat} options={['WAV', 'MP3', 'FLAC', 'AAC']} />
            <SettingSelect label="Sample rate" value={sampleRate} onChange={setSampleRate} options={['22050 Hz', '44100 Hz', '48000 Hz', '96000 Hz']} />
            <SettingSelect label="Bit depth" value={bitDepth} onChange={setBitDepth} options={['16-bit', '24-bit', '32-bit']} />
            <SettingSelect label="Default genre" value={defaultGenre} onChange={setDefaultGenre} options={['Afrobeats', 'Amapiano', 'Hip Hop', 'R&B', 'Gospel', 'Pop', 'Dancehall', 'Electronic', 'Jazz']} />
            <SettingSelect label="Default tempo" value={defaultTempo} onChange={setDefaultTempo} options={['Slow', 'Medium', 'Fast', 'Very fast']} />
          </div>
        </section>

        {/* Volume */}
        <section className="rounded-2xl border border-white/10 bg-[#101526] p-5 md:p-7">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-emerald-500/15 p-3 text-emerald-300">
              <Volume2 size={22} />
            </div>
            <div>
              <h2 className="font-semibold">Audio Preferences</h2>
              <p className="text-xs text-slate-400">Set your preferred master playback level.</p>
            </div>
          </div>

          <div className="rounded-xl bg-[#0b1020] p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm text-slate-300">Master volume preference</span>
              <span className="font-semibold text-violet-300">{masterVolume}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={masterVolume}
              onChange={event => setMasterVolume(Number(event.target.value))}
              className="w-full accent-violet-500"
            />
            <div className="mt-2 flex justify-between text-xs text-slate-600">
              <span>0%</span><span>50%</span><span>100%</span>
            </div>
          </div>
        </section>

        {/* General preferences */}
        <section className="rounded-2xl border border-white/10 bg-[#101526] p-5 md:p-7">
          <h2 className="mb-5 font-semibold">General Preferences</h2>

          <label className="flex items-center justify-between gap-4 border-b border-white/5 py-4">
            <div>
              <div className="text-sm font-medium">Auto-save preference</div>
              <div className="mt-1 text-xs text-slate-500">Enable automatic saving where supported.</div>
            </div>
            <input type="checkbox" checked={autoSave} onChange={event => setAutoSave(event.target.checked)} className="h-5 w-5 accent-violet-500" />
          </label>

          <label className="flex items-center justify-between gap-4 py-4">
            <div>
              <div className="text-sm font-medium">Studio notifications</div>
              <div className="mt-1 text-xs text-slate-500">Show studio notifications and updates.</div>
            </div>
            <input type="checkbox" checked={notifications} onChange={event => setNotifications(event.target.checked)} className="h-5 w-5 accent-violet-500" />
          </label>
        </section>

        {/* Save */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-violet-400/20 bg-violet-500/5 p-5">
          <div>
            <h3 className="font-semibold">Save your preferences</h3>
            <p className="mt-1 text-xs text-slate-400">Settings are saved locally on this device.</p>
          </div>
          <button onClick={saveSettings} className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold hover:bg-violet-500">
            <Save className="mr-2 inline" size={17} /> Save settings
          </button>
        </div>

        <div className="flex items-start gap-3 rounded-xl border border-sky-400/15 bg-sky-500/5 p-4 text-xs leading-5 text-slate-400">
          <Info className="mt-0.5 shrink-0 text-sky-300" size={18} />
          <p>
            This component currently manages files and preferences in the browser.
            Persistent cloud storage, server uploads, audio conversion and actual
            export processing will be connected through NOVA AI's backend later.
          </p>
        </div>
      </div>

      {message && (
        <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl border border-white/10 bg-[#20263a] px-5 py-3 text-sm shadow-2xl">
          <CheckCircle2 size={17} className="text-emerald-400" />
          {message}
        </div>
      )}
    </div>
  );
}
