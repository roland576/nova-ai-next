
'use client';

import React, { useRef, useState } from 'react';
import {
  AudioWaveform,
  Home,
  Heart,
  Compass,
  Settings,
  Music2,
  Mic,
  Clock3,
  UploadCloud,
  Sparkles,
  Search,
  Bell,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Play,
  Pause,
  Plus,
  Crown,
  MoreHorizontal,
  WandSparkles,
  FolderHeart,
  Headphones,
  X,
} from 'lucide-react';

type Page = 'creation' | 'creations' | 'discover';

const genres = [
  { name: 'Afrobeats', emoji: '🥁', color: 'from-orange-500 to-rose-700' },
  { name: 'Gospel', emoji: '✨', color: 'from-amber-400 to-orange-700' },
  { name: 'Hip-Hop', emoji: '🎤', color: 'from-blue-500 to-indigo-900' },
  { name: 'Amapiano', emoji: '🎹', color: 'from-orange-500 to-red-800' },
  { name: 'R&B', emoji: '🎙️', color: 'from-purple-500 to-pink-900' },
  { name: 'Pop', emoji: '🎧', color: 'from-cyan-500 to-blue-900' },
];

const sampleProjects = [
  { title: 'My First Song', genre: 'Afrobeats', emoji: '🌅', color: 'from-orange-500 to-rose-800' },
  { title: 'Midnight Dreams', genre: 'Electronic', emoji: '🌃', color: 'from-blue-500 to-purple-900' },
  { title: 'Cinematic Journey', genre: 'Cinematic', emoji: '🏔️', color: 'from-purple-500 to-indigo-900' },
];

const discoveries = [
  { title: 'Festival Energy', genre: 'Afrobeats inspiration', emoji: '🎉', color: 'from-orange-500 to-red-800' },
  { title: 'Future Sounds', genre: 'Electronic inspiration', emoji: '🎧', color: 'from-cyan-500 to-blue-900' },
  { title: 'Night City', genre: 'Synthwave inspiration', emoji: '🌆', color: 'from-purple-500 to-pink-900' },
];

export default function MusicStudio() {
  const [activePage, setActivePage] = useState<Page>('creation');
  const [prompt, setPrompt] = useState('');
  const [genre, setGenre] = useState('Afrobeats');
  const [mood, setMood] = useState('Happy');
  const [vocals, setVocals] = useState('Vocal');
  const [duration, setDuration] = useState('3 min');
  const [tempo, setTempo] = useState('120 BPM');
  const [uploadedFile, setUploadedFile] = useState('');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [playing, setPlaying] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  function notify(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 3500);
  }

  function generateMusic() {
    if (!prompt.trim()) {
      notify('Describe the music you want to create first.');
      return;
    }

    notify('Your music project is ready to be connected to the AI generation service.');
  }

  function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (file) {
      setUploadedFile(file.name);
      notify(`${file.name} selected. Upload processing will be connected later.`);
    }
  }

  function openProject(title: string) {
    notify(`Project "${title}" selected. Project editing will be connected next.`);
  }

  const filteredProjects = sampleProjects.filter((project) =>
    project.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#050b18] text-white">
      <div className="flex min-h-screen">

        {/* SIDEBAR */}
        <aside className="hidden w-[245px] shrink-0 border-r border-cyan-900/40 bg-[#030916] p-5 md:flex md:flex-col">
          <div className="mb-12 flex items-center gap-3">
            <AudioWaveform className="h-11 w-11 text-cyan-400" />
            <div>
              <h1 className="text-2xl font-black tracking-wider text-cyan-400">
                NOVA
              </h1>
              <p className="text-xs font-bold tracking-[3px] text-white">
                MUSIC STUDIO
              </p>
            </div>
          </div>

          <nav className="space-y-3">
            <button
              onClick={() => setActivePage('creation')}
              className={`flex w-full items-center gap-4 rounded-xl p-4 text-left transition ${
                activePage === 'creation'
                  ? 'border border-cyan-400/30 bg-cyan-400/15 text-cyan-300'
                  : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <Home size={21} />
              <span className="font-semibold">Creation</span>
              {activePage === 'creation' && (
                <span className="ml-auto rounded-full bg-cyan-400 px-2 py-1 text-[10px] font-bold text-black">
                  HOME
                </span>
              )}
            </button>

            <button
              onClick={() => setActivePage('creations')}
              className={`flex w-full items-center gap-4 rounded-xl p-4 text-left transition ${
                activePage === 'creations'
                  ? 'bg-cyan-400/15 text-cyan-300'
                  : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <Heart size={21} />
              <span className="font-semibold">Your Creations</span>
            </button>

            <button
              onClick={() => setActivePage('discover')}
              className={`flex w-full items-center gap-4 rounded-xl p-4 text-left transition ${
                activePage === 'discover'
                  ? 'bg-cyan-400/15 text-cyan-300'
                  : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <Compass size={21} />
              <span className="font-semibold">Discover</span>
            </button>
          </nav>

          <div className="my-8 border-t border-slate-800" />

          <button
            onClick={() => setShowSettings(!showSettings)}
            className="flex items-center gap-4 rounded-xl p-4 text-slate-300 hover:bg-white/5"
          >
            <Settings size={21} />
            Settings
          </button>

          {showSettings && (
            <div className="mt-2 rounded-xl border border-slate-700 bg-slate-900 p-3 text-sm text-slate-300">
              Music preferences and account settings will be added here.
            </div>
          )}

          <div className="mt-auto rounded-2xl border border-purple-500/40 bg-gradient-to-br from-cyan-950/70 to-purple-950/70 p-4">
            <Crown className="mb-3 text-yellow-400" size={26} />
            <h3 className="font-bold">Upgrade to Pro</h3>
            <p className="mt-1 text-xs text-slate-400">
              Unlock more music creation features.
            </p>
            <button
              onClick={() => notify('Subscription plans will be connected later.')}
              className="mt-4 w-full rounded-full bg-gradient-to-r from-cyan-400 to-purple-600 py-2 font-bold text-black"
            >
              Upgrade
            </button>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 font-bold">
              N
            </div>
            <div>
              <p className="text-sm font-semibold">NOVA User</p>
              <p className="text-xs text-slate-500">Free Plan</p>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="min-w-0 flex-1">
          <header className="flex items-center justify-between border-b border-slate-800/80 px-5 py-4 md:px-9">
            <div className="flex items-center gap-3">
              <AudioWaveform className="text-cyan-400 md:hidden" />
              <span className="text-sm text-slate-400">NOVA AI</span>
              <ChevronRight size={15} className="text-slate-600" />
              <span className="font-semibold text-cyan-300">
                {activePage === 'creation'
                  ? 'Creation'
                  : activePage === 'creations'
                  ? 'Your Creations'
                  : 'Discover'}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => notify('You have no new notifications.')}
                aria-label="Notifications"
                className="text-slate-300 hover:text-cyan-300"
              >
                <Bell size={21} />
              </button>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 font-bold">
                N
              </div>
            </div>
          </header>

          {/* MOBILE NAVIGATION */}
          <div className="flex gap-2 overflow-x-auto border-b border-slate-800 px-4 py-3 md:hidden">
            {[
              { id: 'creation' as Page, label: 'Creation', icon: Home },
              { id: 'creations' as Page, label: 'Your Creations', icon: Heart },
              { id: 'discover' as Page, label: 'Discover', icon: Compass },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm ${
                    activePage === item.id
                      ? 'bg-cyan-400 text-black'
                      : 'bg-slate-900 text-slate-300'
                  }`}
                >
                  <Icon size={16} />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="mx-auto max-w-[1500px] space-y-8 p-5 md:p-9">

            {/* CREATION HOMEPAGE */}
            {activePage === 'creation' && (
              <>
                <section className="relative overflow-hidden rounded-3xl border border-cyan-900/50 bg-gradient-to-r from-[#071b31] via-[#10112b] to-[#160b32] p-7 md:p-10">
                  <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full bg-cyan-500/15 blur-[90px]" />
                  <div className="pointer-events-none absolute right-32 top-20 h-60 w-60 rounded-full bg-purple-500/20 blur-[90px]" />

                  <div className="relative z-10 max-w-3xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
                      <Sparkles size={15} />
                      Creation Homepage
                    </span>

                    <h2 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
                      Create Your
                      <br />
                      Next Hit with <span className="text-cyan-400">AI</span>
                    </h2>

                    <p className="mt-4 max-w-xl text-base text-slate-300 md:text-lg">
                      Turn your musical ideas into original music with NOVA AI.
                    </p>
                  </div>

                  <div className="relative z-10 mt-8 flex flex-col gap-2 rounded-2xl border border-cyan-400/30 bg-[#0a1328]/90 p-2 shadow-2xl shadow-cyan-950/30 md:flex-row">
                    <div className="flex flex-1 items-center gap-3 px-3">
                      <Sparkles className="shrink-0 text-cyan-400" />
                      <input
                        value={prompt}
                        onChange={(event) => setPrompt(event.target.value)}
                        placeholder="Describe your music... e.g. An energetic Afrobeats song"
                        className="min-w-0 flex-1 bg-transparent py-4 text-sm text-white outline-none placeholder:text-slate-500 md:text-base"
                      />
                    </div>
                    <button
                      onClick={generateMusic}
                      className="flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-600 px-6 py-4 font-bold text-black transition hover:brightness-110"
                    >
                      Generate Music
                      <ArrowRight size={19} />
                    </button>
                  </div>
                </section>

                {/* MUSIC CONTROLS */}
                <section className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
                  {[
                    {
                      label: 'Genre',
                      value: genre,
                      icon: Music2,
                      options: ['Afrobeats', 'Gospel', 'Hip-Hop', 'Amapiano', 'R&B', 'Pop', 'Jazz', 'Electronic'],
                      change: setGenre,
                    },
                    {
                      label: 'Mood',
                      value: mood,
                      icon: Sparkles,
                      options: ['Happy', 'Emotional', 'Energetic', 'Peaceful', 'Inspirational', 'Dark'],
                      change: setMood,
                    },
                    {
                      label: 'Vocals',
                      value: vocals,
                      icon: Mic,
                      options: ['Vocal', 'Instrumental', 'Male voice', 'Female voice', 'Choir'],
                      change: setVocals,
                    },
                    {
                      label: 'Duration',
                      value: duration,
                      icon: Clock3,
                      options: ['30 sec', '1 min', '2 min', '3 min', '4 min', '5 min'],
                      change: setDuration,
                    },
                    {
                      label: 'Tempo',
                      value: tempo,
                      icon: AudioWaveform,
                      options: ['80 BPM', '100 BPM', '120 BPM', '140 BPM', '160 BPM'],
                      change: setTempo,
                    },
                  ].map((control) => {
                    const Icon = control.icon;
                    return (
                      <label
                        key={control.label}
                        className="flex min-w-0 cursor-pointer items-center gap-3 rounded-2xl border border-slate-800 bg-[#0b1426] p-3 transition hover:border-cyan-500/50"
                      >
                        <Icon className="shrink-0 text-cyan-400" size={22} />
                        <span className="min-w-0 flex-1">
                          <span className="block text-xs text-slate-500">{control.label}</span>
                          <select
                            value={control.value}
                            onChange={(event) => control.change(event.target.value)}
                            className="mt-1 w-full min-w-0 bg-transparent text-sm font-semibold text-white outline-none"
                          >
                            {control.options.map((option) => (
                              <option key={option} value={option} className="bg-slate-900">
                                {option}
                              </option>
                            ))}
                          </select>
                        </span>
                      </label>
                    );
                  })}

                  <button
                    onClick={() => fileInput.current?.click()}
                    className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-[#0b1426] p-3 text-left transition hover:border-cyan-500/50"
                  >
                    <UploadCloud className="shrink-0 text-cyan-400" size={23} />
                    <span className="min-w-0">
                      <span className="block text-xs text-slate-500">Upload</span>
                      <span className="block truncate text-sm font-semibold">
                        {uploadedFile || 'Reference Audio'}
                      </span>
                    </span>
                  </button>

                  <input
                    ref={fileInput}
                    type="file"
                    accept="audio/*"
                    onChange={handleUpload}
                    className="hidden"
                  />
                </section>

                {/* QUICK GENRES */}
                <section>
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-xl font-bold">Quick Genres</h3>
                    <button
                      onClick={() => setActivePage('discover')}
                      className="flex items-center gap-2 text-sm font-semibold text-cyan-400"
                    >
                      Explore more <ArrowRight size={16} />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
                    {genres.map((item) => (
                      <button
                        key={item.name}
                        onClick={() => setGenre(item.name)}
                        className={`group relative flex h-28 items-end overflow-hidden rounded-2xl border p-4 text-left transition hover:-translate-y-1 hover:border-cyan-400 ${
                          genre === item.name
                            ? 'border-cyan-400'
                            : 'border-white/10'
                        }`}
                      >
                        <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-70`} />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
                        <span className="relative text-3xl">{item.emoji}</span>
                        <span className="relative ml-2 font-bold">{item.name}</span>
                      </button>
                    ))}
                  </div>
                </section>

                {/* YOUR CREATIONS AND DISCOVER */}
                <section className="grid gap-5 xl:grid-cols-2">
                  <div className="rounded-3xl border border-slate-800 bg-[#0b1426] p-5">
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Heart className="text-yellow-400" />
                        <div>
                          <h3 className="font-bold">Your Creations</h3>
                          <p className="text-xs text-slate-500">Your music projects</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setActivePage('creations')}
                        className="text-sm font-semibold text-cyan-400"
                      >
                        View All →
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {sampleProjects.map((project) => (
                        <button
                          key={project.title}
                          onClick={() => openProject(project.title)}
                          className="min-w-0 text-left"
                        >
                          <div className={`flex aspect-square items-center justify-center rounded-xl bg-gradient-to-br ${project.color} text-4xl`}>
                            {project.emoji}
                          </div>
                          <p className="mt-2 truncate text-xs font-semibold">
                            {project.title}
                          </p>
                          <p className="text-[10px] text-slate-500">{project.genre}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-3xl border border-purple-900/50 bg-gradient-to-br from-[#11132b] to-[#0b1426] p-5">
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Compass className="text-purple-400" />
                        <div>
                          <h3 className="font-bold">Discover</h3>
                          <p className="text-xs text-slate-500">Explore music inspiration</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setActivePage('discover')}
                        className="text-sm font-semibold text-cyan-400"
                      >
                        View All →
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {discoveries.map((item) => (
                        <button
                          key={item.title}
                          onClick={() => setActivePage('discover')}
                          className="min-w-0 text-left"
                        >
                          <div className={`flex aspect-square items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-4xl`}>
                            {item.emoji}
                          </div>
                          <p className="mt-2 truncate text-xs font-semibold">{item.title}</p>
                          <p className="truncate text-[10px] text-slate-500">{item.genre}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* YOUR CREATIONS PAGE */}
            {activePage === 'creations' && (
              <section>
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div>
                    <h2 className="text-3xl font-black">Your Creations</h2>
                    <p className="mt-2 text-slate-400">
                      Manage and explore your music projects.
                    </p>
                  </div>
                  <button
                    onClick={() => setActivePage('creation')}
                    className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-600 px-5 py-3 font-bold text-black"
                  >
                    <Plus size={19} /> Create Music
                  </button>
                </div>

                <div className="mt-7 flex items-center gap-3 rounded-xl border border-slate-800 bg-[#0b1426] px-4">
                  <Search className="text-slate-500" size={19} />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search your projects..."
                    className="w-full bg-transparent py-4 text-sm outline-none"
                  />
                </div>

                <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
                  {filteredProjects.map((project) => (
                    <button
                      key={project.title}
                      onClick={() => openProject(project.title)}
                      className="rounded-2xl border border-slate-800 bg-[#0b1426] p-3 text-left transition hover:border-cyan-400/60"
                    >
                      <div className={`flex aspect-square items-center justify-center rounded-xl bg-gradient-to-br ${project.color} text-6xl`}>
                        {project.emoji}
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <span className="truncate font-bold">{project.title}</span>
                        <MoreHorizontal size={18} className="shrink-0 text-slate-500" />
                      </div>
                      <p className="mt-1 text-xs text-slate-500">{project.genre} · Draft</p>
                    </button>
                  ))}
                </div>

                {filteredProjects.length === 0 && (
                  <p className="mt-12 text-center text-slate-500">
                    No matching projects found.
                  </p>
                )}
              </section>
            )}

            {/* DISCOVER PAGE */}
            {activePage === 'discover' && (
              <section>
                <div>
                  <h2 className="text-3xl font-black">Discover Music</h2>
                  <p className="mt-2 text-slate-400">
                    Explore genres, sounds and creative inspiration.
                  </p>
                </div>

                <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-3">
                  {genres.map((item) => (
                    <button
                      key={item.name}
                      onClick={() => {
                        setGenre(item.name);
                        setActivePage('creation');
                        notify(`${item.name} selected. Describe your music idea.`);
                      }}
                      className={`relative flex min-h-40 flex-col justify-end overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${item.color} p-5 text-left transition hover:scale-[1.02]`}
                    >
                      <span className="mb-3 text-5xl">{item.emoji}</span>
                      <span className="text-xl font-bold">{item.name}</span>
                      <span className="mt-1 text-sm text-white/70">Explore this genre</span>
                    </button>
                  ))}
                </div>

                <div className="mt-9 rounded-3xl border border-purple-500/30 bg-gradient-to-r from-purple-950/60 to-cyan-950/40 p-7">
                  <WandSparkles className="mb-4 text-cyan-400" size={30} />
                  <h3 className="text-2xl font-bold">Find your next sound</h3>
                  <p className="mt-2 max-w-xl text-slate-400">
                    Explore musical ideas and use them as inspiration for your next creation.
                  </p>
                  <button
                    onClick={() => setActivePage('creation')}
                    className="mt-5 rounded-xl bg-cyan-400 px-5 py-3 font-bold text-black"
                  >
                    Start Creating <ArrowRight className="ml-2 inline" size={17} />
                  </button>
                </div>
              </section>
            )}
          </div>
        </main>
      </div>

      {/* NOTIFICATION */}
      {notice && (
        <div className="fixed bottom-5 left-1/2 z-50 flex max-w-[90%] -translate-x-1/2 items-center gap-3 rounded-xl border border-cyan-500/40 bg-[#101d32] px-5 py-4 text-sm text-white shadow-2xl">
          <Sparkles className="shrink-0 text-cyan-400" size={19} />
          {notice}
          <button onClick={() => setNotice('')} aria-label="Close notification">
            <X size={17} className="text-slate-400" />
          </button>
        </div>
      )}
    </div>
  );
}
