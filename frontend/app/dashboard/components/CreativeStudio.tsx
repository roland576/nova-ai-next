
'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AudioWaveform, Home, Music2, Mic, Settings, SlidersHorizontal,
  UploadCloud, Sparkles, Search, Bell, ChevronRight, ArrowRight,
  Plus, Crown, WandSparkles, X, PenLine, BookOpen, Copy,
  Save, CheckCircle2, Play, Square, Headphones, Drum, Piano,
  Guitar, Radio, FileAudio, Download, Trash2, Compass,
  FolderHeart, Clock3, Volume2, Menu, Disc3, Layers,
  AudioLines, Mic2, Library, Music, Heart, Pause
} from 'lucide-react';

import MusicSettingsUpload from './components/MusicSettingsUpload';

type Page =
  | 'create'
  | 'instruments'
  | 'lyrics'
  | 'vocals'
  | 'creations'
  | 'discover'
  | 'settings';

type Instrument = {
  id: number;
  name: string;
  category: string;
  description: string;
  icon: React.ElementType;
};

const instruments: Instrument[] = [
  { id: 1, name: 'Grand Piano', category: 'Keys', description: 'Classic grand piano sound', icon: Piano },
  { id: 2, name: 'Electric Piano', category: 'Keys', description: 'Warm electric piano tones', icon: Piano },
  { id: 3, name: 'Synthesizer', category: 'Keys', description: 'Modern electronic sounds', icon: AudioWaveform },
  { id: 4, name: 'Acoustic Guitar', category: 'Strings', description: 'Natural acoustic guitar', icon: Guitar },
  { id: 5, name: 'Electric Guitar', category: 'Strings', description: 'Electric guitar tones', icon: Guitar },
  { id: 6, name: 'Bass Guitar', category: 'Strings', description: 'Deep bass sound', icon: Guitar },
  { id: 7, name: 'Violin', category: 'Strings', description: 'Expressive orchestral strings', icon: Music2 },
  { id: 8, name: 'Cello', category: 'Strings', description: 'Deep orchestral strings', icon: Music2 },
  { id: 9, name: 'Drum Kit', category: 'Drums', description: 'Complete acoustic drum kit', icon: Drum },
  { id: 10, name: 'Electronic Drums', category: 'Drums', description: 'Electronic drum patterns', icon: AudioWaveform },
  { id: 11, name: 'Bongos', category: 'Percussion', description: 'Hand percussion rhythms', icon: Drum },
  { id: 12, name: 'Congas', category: 'Percussion', description: 'Traditional percussion', icon: Drum },
  { id: 13, name: 'Shaker', category: 'Percussion', description: 'Rhythmic shaker sounds', icon: Radio },
  { id: 14, name: 'Flute', category: 'Winds', description: 'Soft melodic flute', icon: Music2 },
  { id: 15, name: 'Saxophone', category: 'Winds', description: 'Expressive saxophone', icon: Music2 },
  { id: 16, name: 'Trumpet', category: 'Winds', description: 'Bright brass sound', icon: Music2 },
  { id: 17, name: 'Clarinet', category: 'Winds', description: 'Warm woodwind sound', icon: Music2 },
  { id: 18, name: 'Church Organ', category: 'Keys', description: 'Full organ sound', icon: Piano },
  { id: 19, name: 'African Percussion', category: 'Percussion', description: 'Traditional African rhythms', icon: Drum },
  { id: 20, name: 'Orchestral Strings', category: 'Strings', description: 'Layered string ensemble', icon: AudioWaveform },
];

const genres = [
  'Afrobeats', 'Amapiano', 'Hip Hop', 'R&B', 'Gospel',
  'Dancehall', 'Pop', 'Jazz', 'Reggae', 'Electronic',
  'Classical', 'Traditional'
];

const moods = [
  'Happy', 'Energetic', 'Romantic', 'Peaceful',
  'Emotional', 'Dark', 'Inspirational', 'Epic'
];

const demoProjects = [
  { id: 1, title: 'African Sunrise', genre: 'Afrobeats', duration: '03:24', date: 'Today' },
  { id: 2, title: 'Midnight Dreams', genre: 'R&B', duration: '02:58', date: 'Yesterday' },
  { id: 3, title: 'Victory Song', genre: 'Gospel', duration: '04:10', date: 'Recently' },
];

const navItems: { id: Page; label: string; icon: React.ElementType }[] = [
  { id: 'create', label: 'Create Music', icon: Sparkles },
  { id: 'instruments', label: 'Instrument Library', icon: Piano },
  { id: 'lyrics', label: 'Lyrics Centre', icon: BookOpen },
  { id: 'vocals', label: 'Vocal Studio', icon: Mic },
  { id: 'creations', label: 'My Creations', icon: FolderHeart },
  { id: 'discover', label: 'Discover', icon: Compass },
  { id: 'settings', label: 'Settings & Uploads', icon: SlidersHorizontal },
];

export default function MusicStudio() {
  const [activePage, setActivePage] = useState<Page>('create');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [genre, setGenre] = useState('Afrobeats');
  const [mood, setMood] = useState('Energetic');
  const [vocals, setVocals] = useState('Instrumental');
  const [duration, setDuration] = useState('3 minutes');
  const [tempo, setTempo] = useState('110');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [instrumentSearch, setInstrumentSearch] = useState('');
  const [instrumentCategory, setInstrumentCategory] = useState('All');
  const [selectedInstruments, setSelectedInstruments] = useState<number[]>([]);
  const [projects, setProjects] = useState(demoProjects);
  const [uploadedAudio, setUploadedAudio] = useState<File[]>([]);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const [songTitle, setSongTitle] = useState('');
  const [songTheme, setSongTheme] = useState('');
  const [verseOne, setVerseOne] = useState('');
  const [chorus, setChorus] = useState('');
  const [verseTwo, setVerseTwo] = useState('');
  const [bridge, setBridge] = useState('');

  const [vocalFile, setVocalFile] = useState<File | null>(null);
  const [recording, setRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState('');
  const [vocalPreset, setVocalPreset] = useState('Clean');
  const [vocalVolume, setVocalVolume] = useState('80');

  const recorderRef = useRef<MediaRecorder | null>(null);
  const recordingChunks = useRef<Blob[]>([]);
  const audioInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (recordedUrl) URL.revokeObjectURL(recordedUrl);
    };
  }, [recordedUrl]);

  const notify = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 3000);
  };

  const handleAudioUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    setUploadedAudio(previous => [...previous, ...files]);
    notify(`${files.length} audio file(s) added to this session.`);
    event.target.value = '';
  };

  const toggleInstrument = (id: number) => {
    setSelectedInstruments(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );
  };

  const saveProject = () => {
    if (!prompt.trim()) {
      notify('Describe your music idea first.');
      return;
    }

    const newProject = {
      id: Date.now(),
      title: prompt.trim().slice(0, 35),
      genre,
      duration: duration === '3 minutes' ? '03:00' : duration,
      date: 'Just now',
    };

    setProjects(previous => [newProject, ...previous]);
    notify('Project saved to My Creations.');
    setActivePage('creations');
  };

  const saveLyrics = () => {
    const content = [
      `Title: ${songTitle}`,
      `Theme: ${songTheme}`,
      '',
      'VERSE 1',
      verseOne,
      '',
      'CHORUS',
      chorus,
      '',
      'VERSE 2',
      verseTwo,
      '',
      'BRIDGE',
      bridge,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${songTitle || 'my-lyrics'}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    notify('Lyrics downloaded.');
  };

  const copyLyrics = async () => {
    const content = [
      songTitle,
      verseOne,
      chorus,
      verseTwo,
      bridge,
    ].join('\n\n');

    try {
      await navigator.clipboard.writeText(content);
      notify('Lyrics copied.');
    } catch {
      notify('Copy is not available in this browser.');
    }
  };

  const startRecording = async () => {
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        notify('Audio recording is not supported by this browser.');
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      recordingChunks.current = [];

      recorder.ondataavailable = event => {
        if (event.data.size > 0) recordingChunks.current.push(event.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(recordingChunks.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setRecordedUrl(url);
        stream.getTracks().forEach(track => track.stop());
      };

      recorderRef.current = recorder;
      recorder.start();
      setRecording(true);
      notify('Recording started.');
    } catch {
      notify('Microphone permission was not granted or is unavailable.');
    }
  };

  const stopRecording = () => {
    if (recorderRef.current?.state === 'recording') {
      recorderRef.current.stop();
      setRecording(false);
      notify('Recording saved in this session.');
    }
  };

  const filteredInstruments = instruments.filter(item => {
    const matchesCategory =
      instrumentCategory === 'All' || item.category === instrumentCategory;
    const matchesSearch = item.name.toLowerCase().includes(instrumentSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(search.toLowerCase()) ||
    project.genre.toLowerCase().includes(search.toLowerCase())
  );

  const pageTitle = navItems.find(item => item.id === activePage)?.label || 'Music Studio';

  const SidebarContent = () => (
    <>
      <div className="flex items-center gap-3 px-5 py-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-600 text-white">
          <AudioWaveform size={25} />
        </div>
        <div>
          <h1 className="text-lg font-bold text-white">NOVA MUSIC</h1>
          <p className="text-xs text-slate-400">Creative Studio</p>
        </div>
      </div>

      <div className="px-4 pb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Workspace
      </div>

      <nav className="space-y-1 px-3">
        {navItems.map(item => {
          const Icon = item.icon;
          const active = activePage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => {
                setActivePage(item.id);
                setMobileMenu(false);
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${
                active
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={19} />
              <span className="flex-1">{item.label}</span>
              {active && <ChevronRight size={16} />}
            </button>
          );
        })}
      </nav>

      <div className="mx-4 mt-8 rounded-2xl border border-violet-500/30 bg-violet-500/10 p-4">
        <Crown className="mb-2 text-violet-300" size={23} />
        <h3 className="font-semibold text-white">NOVA Pro</h3>
        <p className="mt-1 text-xs leading-5 text-slate-400">
          Unlock advanced creative tools and production features.
        </p>
        <button
          onClick={() => notify('NOVA Pro subscription will be connected later.')}
          className="mt-3 w-full rounded-lg bg-violet-600 py-2 text-sm font-semibold text-white hover:bg-violet-500"
        >
          Explore Pro
        </button>
      </div>

      <div className="mt-auto px-5 py-5 text-xs text-slate-500">
        NOVA AI Music Studio
      </div>
    </>
  );

  const Field = ({
    label,
    value,
    onChange,
    placeholder,
  }: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
  }) => (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-300">{label}</span>
      <input
        value={value}
        onChange={event => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-violet-500"
      />
    </label>
  );

  return (
    <div className="min-h-screen bg-[#080b14] text-white">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 shrink-0 flex-col border-r border-slate-800 bg-[#0c1020] lg:flex">
          <SidebarContent />
        </aside>

        {mobileMenu && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div className="flex w-80 max-w-[85%] flex-col border-r border-slate-800 bg-[#0c1020]">
              <div className="flex justify-end px-4 pt-4">
                <button onClick={() => setMobileMenu(false)} aria-label="Close menu">
                  <X size={23} />
                </button>
              </div>
              <SidebarContent />
            </div>
            <button
              className="flex-1 bg-black/70"
              onClick={() => setMobileMenu(false)}
              aria-label="Close navigation"
            />
          </div>
        )}

        <main className="min-w-0 flex-1 pb-24 lg:pb-8">
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-800 bg-[#080b14]/95 px-4 py-4 backdrop-blur md:px-8">
            <div className="flex items-center gap-3">
              <button
                className="lg:hidden"
                onClick={() => setMobileMenu(true)}
                aria-label="Open menu"
              >
                <Menu size={23} />
              </button>
              <div>
                <p className="text-xs text-slate-500">NOVA AI / Music Studio</p>
                <h2 className="text-lg font-bold md:text-xl">{pageTitle}</h2>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => notify('You are all caught up.')}
                className="rounded-xl border border-slate-700 p-2 text-slate-300 hover:bg-slate-800"
                aria-label="Notifications"
              >
                <Bell size={19} />
              </button>
              <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-violet-600 font-bold sm:flex">
                N
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-7xl p-4 md:p-8">
            {activePage === 'create' && (
              <div className="space-y-7">
                <section className="overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-950 via-[#17132d] to-[#101827] p-6 md:p-9">
                  <div className="max-w-3xl">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 text-xs text-violet-200">
                      <Sparkles size={14} /> AI MUSIC CREATION
                    </div>
                    <h2 className="text-3xl font-bold leading-tight md:text-5xl">
                      Turn your ideas into music.
                    </h2>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 md:text-base">
                      Describe the sound you imagine and prepare your music project.
                    </p>
                  </div>
                </section>

                <section className="rounded-2xl border border-slate-800 bg-[#101625] p-5 md:p-7">
                  <div className="mb-4 flex items-center gap-2">
                    <WandSparkles className="text-violet-400" />
                    <h3 className="text-lg font-bold">Describe your music</h3>
                  </div>
                  <textarea
                    value={prompt}
                    onChange={event => setPrompt(event.target.value)}
                    rows={5}
                    placeholder="Example: Create an uplifting Afrobeats song with African percussion, warm piano, deep bass and an energetic rhythm..."
                    className="w-full resize-y rounded-xl border border-slate-700 bg-slate-900 p-4 text-sm leading-6 text-white outline-none focus:border-violet-500"
                  />

                  <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <label>
                      <span className="mb-2 block text-sm text-slate-400">Genre</span>
                      <select value={genre} onChange={e => setGenre(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-sm">
                        {genres.map(item => <option key={item}>{item}</option>)}
                      </select>
                    </label>
                    <label>
                      <span className="mb-2 block text-sm text-slate-400">Mood</span>
                      <select value={mood} onChange={e => setMood(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-sm">
                        {moods.map(item => <option key={item}>{item}</option>)}
                      </select>
                    </label>
                    <label>
                      <span className="mb-2 block text-sm text-slate-400">Vocals</span>
                      <select value={vocals} onChange={e => setVocals(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-sm">
                        <option>Instrumental</option>
                        <option>Male vocals</option>
                        <option>Female vocals</option>
                        <option>Choir</option>
                        <option>Duet</option>
                      </select>
                    </label>
                    <label>
                      <span className="mb-2 block text-sm text-slate-400">Duration</span>
                      <select value={duration} onChange={e => setDuration(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-sm">
                        <option>1 minute</option>
                        <option>2 minutes</option>
                        <option>3 minutes</option>
                        <option>4 minutes</option>
                        <option>5 minutes</option>
                      </select>
                    </label>
                  </div>

                  <div className="mt-5 max-w-xs">
                    <Field label="Tempo (BPM)" value={tempo} onChange={setTempo} />
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button onClick={saveProject} className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold hover:bg-violet-500">
                      <Sparkles size={17} /> Save Music Project
                    </button>
                    <button onClick={() => audioInputRef.current?.click()} className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3 text-sm hover:bg-slate-800">
                      <UploadCloud size={17} /> Add Reference Audio
                    </button>
                    <input ref={audioInputRef} type="file" accept="audio/*" multiple className="hidden" onChange={handleAudioUpload} />
                  </div>

                  {uploadedAudio.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {uploadedAudio.map((file, index) => (
                        <div key={`${file.name}-${index}`} className="flex items-center gap-2 text-sm text-slate-300">
                          <FileAudio size={16} className="text-violet-400" />
                          {file.name}
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="mt-4 text-xs text-slate-500">
                    Project saving is available in this session. AI music generation and cloud storage require backend integration.
                  </p>
                </section>

                <section>
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-lg font-bold">Explore genres</h3>
                    <button onClick={() => setActivePage('discover')} className="text-sm text-violet-400">View all <ArrowRight className="inline" size={15} /></button>
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    {genres.slice(0, 8).map((item, index) => (
                      <button key={item} onClick={() => setGenre(item)} className={`rounded-xl border p-4 text-left transition ${genre === item ? 'border-violet-500 bg-violet-500/10' : 'border-slate-800 bg-[#101625] hover:border-slate-600'}`}>
                        <Music2 className="mb-3 text-violet-400" size={22} />
                        <span className="font-semibold">{item}</span>
                        <p className="mt-1 text-xs text-slate-500">Music style</p>
                      </button>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {activePage === 'instruments' && (
              <section className="space-y-5">
                <div>
                  <h2 className="text-2xl font-bold">Instrument Library</h2>
                  <p className="mt-2 text-sm text-slate-400">Explore instruments and select sounds for your projects.</p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 text-slate-500" size={18} />
                    <input value={instrumentSearch} onChange={e => setInstrumentSearch(e.target.value)} placeholder="Search instruments..." className="w-full rounded-xl border border-slate-700 bg-[#101625] py-3 pl-10 pr-4 text-sm outline-none focus:border-violet-500" />
                  </div>
                  <select value={instrumentCategory} onChange={e => setInstrumentCategory(e.target.value)} className="rounded-xl border border-slate-700 bg-[#101625] px-4 py-3 text-sm">
                    {['All', 'Keys', 'Strings', 'Drums', 'Percussion', 'Winds'].map(item => <option key={item}>{item}</option>)}
                  </select>
                </div>

                <p className="text-sm text-slate-400">{selectedInstruments.length} instruments selected</p>

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredInstruments.map(item => {
                    const Icon = item.icon;
                    const selected = selectedInstruments.includes(item.id);
                    return (
                      <button key={item.id} onClick={() => toggleInstrument(item.id)} className={`rounded-2xl border p-4 text-left transition ${selected ? 'border-violet-500 bg-violet-500/10' : 'border-slate-800 bg-[#101625] hover:border-slate-600'}`}>
                        <div className="flex items-center justify-between">
                          <div className="rounded-xl bg-violet-500/10 p-3 text-violet-400"><Icon size={23} /></div>
                          {selected && <CheckCircle2 className="text-violet-400" size={19} />}
                        </div>
                        <h3 className="mt-4 font-semibold">{item.name}</h3>
                        <p className="mt-1 text-xs text-slate-400">{item.description}</p>
                        <p className="mt-3 text-xs text-violet-300">{item.category}</p>
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-slate-500">Instrument selection is currently a project-planning feature. Playable instrument engines will be connected later.</p>
              </section>
            )}

            {activePage === 'lyrics' && (
              <section className="space-y-5">
                <div>
                  <h2 className="text-2xl font-bold">Lyrics & Songwriting Centre</h2>
                  <p className="mt-2 text-sm text-slate-400">Write, organise and save your song lyrics.</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Song title" value={songTitle} onChange={setSongTitle} placeholder="Enter song title" />
                  <Field label="Song theme" value={songTheme} onChange={setSongTheme} placeholder="What is the song about?" />
                </div>

                {[
                  { label: 'Verse 1', value: verseOne, setter: setVerseOne, placeholder: 'Write the opening verse...' },
                  { label: 'Chorus', value: chorus, setter: setChorus, placeholder: 'Write the main chorus...' },
                  { label: 'Verse 2', value: verseTwo, setter: setVerseTwo, placeholder: 'Write the second verse...' },
                  { label: 'Bridge', value: bridge, setter: setBridge, placeholder: 'Write the bridge...' },
                ].map(section => (
                  <div key={section.label} className="rounded-2xl border border-slate-800 bg-[#101625] p-5">
                    <h3 className="mb-3 font-semibold">{section.label}</h3>
                    <textarea value={section.value} onChange={e => section.setter(e.target.value)} rows={5} placeholder={section.placeholder} className="w-full rounded-xl border border-slate-700 bg-slate-900 p-4 text-sm leading-6 outline-none focus:border-violet-500" />
                  </div>
                ))}

                <div className="flex flex-wrap gap-3">
                  <button onClick={saveLyrics} className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold"><Save size={17} /> Download Lyrics</button>
                  <button onClick={copyLyrics} className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3 text-sm"><Copy size={17} /> Copy Lyrics</button>
                </div>
                <p className="text-xs text-slate-500">AI songwriting assistance will be connected to the NOVA AI backend later.</p>
              </section>
            )}

            {activePage === 'vocals' && (
              <section className="space-y-5">
                <div>
                  <h2 className="text-2xl font-bold">Vocal Studio</h2>
                  <p className="mt-2 text-sm text-slate-400">Record or upload vocals and prepare your vocal settings.</p>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-[#101625] p-6">
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-violet-500/10 text-violet-400">
                    <Mic2 size={42} />
                  </div>
                  <h3 className="mt-4 text-center text-lg font-semibold">Voice Recording</h3>
                  <p className="mt-2 text-center text-sm text-slate-400">Use your microphone to record a vocal idea.</p>
                  <div className="mt-6 flex justify-center gap-3">
                    {!recording ? (
                      <button onClick={startRecording} className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold">
                        <Mic size={17} /> Start Recording
                      </button>
                    ) : (
                      <button onClick={stopRecording} className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold">
                        <Square size={16} /> Stop Recording
                      </button>
                    )}
                  </div>
                  {recordedUrl && (
                    <div className="mt-5">
                      <audio controls src={recordedUrl} className="w-full" />
                      <a href={recordedUrl} download="nova-vocal-recording.webm" className="mt-3 inline-flex items-center gap-2 text-sm text-violet-300">
                        <Download size={16} /> Download recording
                      </a>
                    </div>
                  )}
                </div>

                <div className="rounded-2xl border border-slate-800 bg-[#101625] p-5">
                  <h3 className="mb-4 font-semibold">Upload Vocal Audio</h3>
                  <label className="flex cursor-pointer flex-col items-center rounded-xl border border-dashed border-slate-600 p-7 text-center hover:border-violet-500">
                    <UploadCloud className="mb-3 text-violet-400" size={30} />
                    <span className="text-sm font-medium">Choose an audio file</span>
                    <span className="mt-1 text-xs text-slate-500">Select a recording from your device</span>
                    <input type="file" accept="audio/*" className="hidden" onChange={e => setVocalFile(e.target.files?.[0] || null)} />
                  </label>
                  {vocalFile && <p className="mt-3 text-sm text-slate-300">{vocalFile.name}</p>}
                </div>

                <div className="rounded-2xl border border-slate-800 bg-[#101625] p-5">
                  <h3 className="mb-4 font-semibold">Vocal Preferences</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label>
                      <span className="mb-2 block text-sm text-slate-400">Vocal preset</span>
                      <select value={vocalPreset} onChange={e => setVocalPreset(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-sm">
                        <option>Clean</option>
                        <option>Warm</option>
                        <option>Studio</option>
                        <option>Natural</option>
                        <option>Bright</option>
                      </select>
                    </label>
                    <label>
                      <span className="mb-2 block text-sm text-slate-400">Vocal volume: {vocalVolume}%</span>
                      <input type="range" min="0" max="100" value={vocalVolume} onChange={e => setVocalVolume(e.target.value)} className="mt-3 w-full accent-violet-500" />
                    </label>
                  </div>
                  <p className="mt-4 text-xs text-slate-500">These are saved preferences only. Audio effects and processing require an audio engine integration.</p>
                </div>
              </section>
            )}

            {activePage === 'creations' && (
              <section className="space-y-5">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="text-2xl font-bold">My Creations</h2>
                    <p className="mt-2 text-sm text-slate-400">Your saved music project list.</p>
                  </div>
                  <button onClick={() => setActivePage('create')} className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold">
                    <Plus size={17} /> New Project
                  </button>
                </div>

                <div className="relative">
                  <Search className="absolute left-3 top-3 text-slate-500" size={18} />
                  <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search your projects..." className="w-full rounded-xl border border-slate-700 bg-[#101625] py-3 pl-10 pr-4 text-sm outline-none focus:border-violet-500" />
                </div>

                {filteredProjects.length === 0 ? (
                  <div className="rounded-2xl border border-slate-800 bg-[#101625] p-10 text-center">
                    <FolderHeart className="mx-auto mb-3 text-slate-500" size={35} />
                    <p className="font-semibold">No projects found</p>
                    <p className="mt-2 text-sm text-slate-500">Create a project or change your search.</p>
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredProjects.map(project => (
                      <div key={project.id} className="rounded-2xl border border-slate-800 bg-[#101625] p-5">
                        <div className="flex h-28 items-center justify-center rounded-xl bg-gradient-to-br from-violet-900/60 to-slate-900">
                          <AudioWaveform size={42} className="text-violet-300" />
                        </div>
                        <h3 className="mt-4 font-semibold">{project.title}</h3>
                        <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                          <span>{project.genre}</span>
                          <span>{project.duration}</span>
                        </div>
                        <p className="mt-2 text-xs text-slate-500">{project.date}</p>
                        <div className="mt-4 flex gap-2">
                          <button onClick={() => { setSelectedProject(project.id); notify('Project selected.'); }} className="flex-1 rounded-lg border border-slate-700 py-2 text-sm hover:bg-slate-800">
                            <Play className="mr-1 inline" size={14} /> Select
                          </button>
                          <button onClick={() => setProjects(previous => previous.filter(item => item.id !== project.id))} className="rounded-lg border border-slate-700 px-3 text-slate-400 hover:bg-red-500/10 hover:text-red-400" aria-label={`Delete ${project.title}`}>
                            <Trash2 size={16} />
                          </button>
                        </div>
                        {selectedProject === project.id && <p className="mt-2 text-xs text-violet-300">Selected project</p>}
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {activePage === 'discover' && (
              <section className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold">Discover Music</h2>
                  <p className="mt-2 text-sm text-slate-400">Explore genres and find inspiration for your next project.</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {genres.map((item, index) => (
                    <button key={item} onClick={() => { setGenre(item); setActivePage('create'); }} className="group rounded-2xl border border-slate-800 bg-[#101625] p-5 text-left transition hover:border-violet-500">
                      <div className="flex items-center justify-between">
                        <div className="rounded-xl bg-violet-500/10 p-3 text-violet-400"><Disc3 size={24} /></div>
                        <ArrowRight className="text-slate-600 transition group-hover:text-violet-400" size={18} />
                      </div>
                      <h3 className="mt-4 font-semibold">{item}</h3>
                      <p className="mt-1 text-sm text-slate-500">Explore this style in your next creation.</p>
                    </button>
                  ))}
                </div>

                <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-6">
                  <div className="flex items-center gap-3">
                    <Heart className="text-violet-400" />
                    <h3 className="font-semibold">Your creative journey</h3>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    Explore different sounds, combine instruments and develop your own musical ideas.
                  </p>
                </div>
              </section>
            )}

            {activePage === 'settings' && (
              <MusicSettingsUpload />
            )}
          </div>
        </main>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-4 border-t border-slate-800 bg-[#0c1020] px-1 py-2 lg:hidden">
        {[
          { id: 'create' as Page, label: 'Create', icon: Home },
          { id: 'instruments' as Page, label: 'Instruments', icon: Piano },
          { id: 'lyrics' as Page, label: 'Lyrics', icon: BookOpen },
          { id: 'vocals' as Page, label: 'Vocals', icon: Mic },
          { id: 'creations' as Page, label: 'Projects', icon: FolderHeart },
          { id: 'discover' as Page, label: 'Discover', icon: Compass },
          { id: 'settings' as Page, label: 'Settings', icon: Settings },
        ].map(item => {
          const Icon = item.icon;
          return (
            <button key={item.id} onClick={() => setActivePage(item.id)} className={`flex flex-col items-center gap-1 rounded-lg py-2 text-[10px] ${activePage === item.id ? 'text-violet-400' : 'text-slate-500'}`}>
              <Icon size={19} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {notice && (
        <div className="fixed bottom-24 right-4 z-[60] max-w-[90%] rounded-xl border border-violet-500/30 bg-[#1b1730] px-4 py-3 text-sm text-white shadow-xl lg:bottom-6">
          <CheckCircle2 className="mr-2 inline text-violet-400" size={17} />
          {notice}
        </div>
      )}
    </div>
  );
}
