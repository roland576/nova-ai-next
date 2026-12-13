
'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AudioWaveform, Home, Heart, Compass, Settings, Music2, Mic,
  Clock3, UploadCloud, Sparkles, Search, Bell, ChevronRight,
  ArrowRight, Plus, Crown, MoreHorizontal, WandSparkles, X,
  PenLine, BookOpen, Copy, Save, Languages, FileText,
  CheckCircle2, Play, Square, Headphones, SlidersHorizontal,
  Volume2, Radio, Layers, Drum, Guitar, Piano, Download,
  Filter, FolderOpen, Mic2, Waves, Trash2
} from 'lucide-react';

type Page =
  | 'creation'
  | 'instruments'
  | 'creations'
  | 'discover'
  | 'lyrics'
  | 'vocals';

type InstrumentCategory =
  | 'All'
  | 'Drums & Percussion'
  | 'Keys & Piano'
  | 'Guitars & Bass'
  | 'Synthesizers'
  | 'African Instruments'
  | 'Cinematic & Ambient'
  | 'Effects';

type Instrument = {
  id: string;
  name: string;
  category: Exclude<InstrumentCategory, 'All'>;
  description: string;
  emoji: string;
  sound: string;
};

const instrumentCategories: InstrumentCategory[] = [
  'All',
  'Drums & Percussion',
  'Keys & Piano',
  'Guitars & Bass',
  'Synthesizers',
  'African Instruments',
  'Cinematic & Ambient',
  'Effects'
];

const instruments: Instrument[] = [
  { id: 'i1', name: 'Studio Drum Kit', category: 'Drums & Percussion', description: 'A complete acoustic drum sound for modern songs.', emoji: '🥁', sound: 'Punchy rhythm' },
  { id: 'i2', name: 'Electronic Drums', category: 'Drums & Percussion', description: 'Electronic beats for dance, pop and electronic music.', emoji: '🎛️', sound: 'Electronic rhythm' },
  { id: 'i3', name: 'Congas', category: 'Drums & Percussion', description: 'Warm hand percussion for rhythmic arrangements.', emoji: '🪘', sound: 'Hand percussion' },
  { id: 'i4', name: 'Shakers', category: 'Drums & Percussion', description: 'Light percussion textures and rhythmic movement.', emoji: '🥁', sound: 'Soft percussion' },
  { id: 'i5', name: 'Grand Piano', category: 'Keys & Piano', description: 'Expressive piano tones for melodies and chords.', emoji: '🎹', sound: 'Acoustic keys' },
  { id: 'i6', name: 'Electric Piano', category: 'Keys & Piano', description: 'Smooth electric keyboard tones.', emoji: '🎹', sound: 'Electric keys' },
  { id: 'i7', name: 'Vintage Organ', category: 'Keys & Piano', description: 'Classic organ tones for soulful arrangements.', emoji: '🎹', sound: 'Organ' },
  { id: 'i8', name: 'Acoustic Guitar', category: 'Guitars & Bass', description: 'Natural guitar tones for chords and melodies.', emoji: '🎸', sound: 'Acoustic strings' },
  { id: 'i9', name: 'Electric Guitar', category: 'Guitars & Bass', description: 'Electric guitar tones for leads and riffs.', emoji: '🎸', sound: 'Electric strings' },
  { id: 'i10', name: 'Bass Guitar', category: 'Guitars & Bass', description: 'Low-frequency foundation for your music.', emoji: '🎸', sound: 'Bass' },
  { id: 'i11', name: 'Analog Synth', category: 'Synthesizers', description: 'Classic electronic sounds and lead tones.', emoji: '🎚️', sound: 'Analog synthesis' },
  { id: 'i12', name: 'Digital Synth', category: 'Synthesizers', description: 'Modern electronic textures and sound design.', emoji: '🎛️', sound: 'Digital synthesis' },
  { id: 'i13', name: 'African Talking Drum', category: 'African Instruments', description: 'Traditional African-inspired rhythmic tones.', emoji: '🪘', sound: 'African percussion' },
  { id: 'i14', name: 'Adungu', category: 'African Instruments', description: 'A traditional East African harp-inspired sound.', emoji: '🎼', sound: 'Traditional strings' },
  { id: 'i15', name: 'Endongo', category: 'African Instruments', description: 'Traditional East African lyre-inspired sound.', emoji: '🎶', sound: 'Traditional lyre' },
  { id: 'i16', name: 'Mbira', category: 'African Instruments', description: 'Bright, resonant thumb-piano-inspired tones.', emoji: '🎵', sound: 'Traditional keys' },
  { id: 'i17', name: 'Cinematic Strings', category: 'Cinematic & Ambient', description: 'Atmospheric string textures for film music.', emoji: '🎻', sound: 'Orchestral' },
  { id: 'i18', name: 'Ambient Pad', category: 'Cinematic & Ambient', description: 'Soft background textures and soundscapes.', emoji: '🌌', sound: 'Atmospheric' },
  { id: 'i19', name: 'Sound Effects', category: 'Effects', description: 'Creative sound effects for music and productions.', emoji: '✨', sound: 'Sound design' },
  { id: 'i20', name: 'Transitions', category: 'Effects', description: 'Transition sounds for arrangements and intros.', emoji: '🔊', sound: 'Transitions' }
];

const demoProjects = [
  { id: 1, title: 'Midnight Dreams', genre: 'Afrobeats', duration: '3:24', date: 'Recently created', emoji: '🌙' },
  { id: 2, title: 'Golden Memories', genre: 'R&B', duration: '2:58', date: 'Recently created', emoji: '✨' },
  { id: 3, title: 'African Sunrise', genre: 'Afro Fusion', duration: '4:02', date: 'Recently created', emoji: '🌅' },
  { id: 4, title: 'Future Sounds', genre: 'Electronic', duration: '3:12', date: 'Recently created', emoji: '🚀' }
];

const genres = [
  'Afrobeats', 'Amapiano', 'Hip Hop', 'R&B', 'Gospel',
  'Pop', 'Dancehall', 'Afro Fusion', 'Electronic', 'Jazz'
];

const moods = ['Happy', 'Energetic', 'Romantic', 'Calm', 'Sad', 'Motivational', 'Dark', 'Cinematic'];

export default function MusicStudio() {
  const [activePage, setActivePage] = useState<Page>('creation');
  const [notice, setNotice] = useState('');
  const [prompt, setPrompt] = useState('');
  const [genre, setGenre] = useState('Afrobeats');
  const [mood, setMood] = useState('Energetic');
  const [vocals, setVocals] = useState('With vocals');
  const [duration, setDuration] = useState('3 minutes');
  const [tempo, setTempo] = useState('Medium');
  const [uploadedFile, setUploadedFile] = useState('');
  const [projects, setProjects] = useState(demoProjects);
  const [projectSearch, setProjectSearch] = useState('');
  const [selectedInstrument, setSelectedInstrument] = useState<Instrument | null>(null);
  const [instrumentSearch, setInstrumentSearch] = useState('');
  const [instrumentCategory, setInstrumentCategory] = useState<InstrumentCategory>('All');

  const [songTitle, setSongTitle] = useState('');
  const [songTheme, setSongTheme] = useState('');
  const [songLanguage, setSongLanguage] = useState('English');
  const [verse1, setVerse1] = useState('');
  const [chorus, setChorus] = useState('');
  const [verse2, setVerse2] = useState('');
  const [bridge, setBridge] = useState('');

  const [voiceType, setVoiceType] = useState('Natural');
  const [vocalStyle, setVocalStyle] = useState('Melodic');
  const [vocalEffect, setVocalEffect] = useState('Studio Clean');
  const [vocalFileName, setVocalFileName] = useState('');
  const [audioUrl, setAudioUrl] = useState('');
  const [recording, setRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);

  const [showSettings, setShowSettings] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const musicInputRef = useRef<HTMLInputElement>(null);
  const vocalInputRef = useRef<HTMLInputElement>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const notify = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 3000);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      streamRef.current?.getTracks().forEach(track => track.stop());
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const handleMusicUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadedFile(file.name);
    notify('Reference audio selected.');
  };

  const handleVocalUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(URL.createObjectURL(file));
    setVocalFileName(file.name);
    notify('Vocal audio uploaded.');
  };

  const generateMusic = () => {
    if (!prompt.trim()) {
      notify('Describe the music you want to create first.');
      return;
    }
    notify('Your music brief is ready. Connect a music-generation API to generate audio.');
  };

  const startRecording = async () => {
    try {
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
        notify('Audio recording is not supported in this browser.');
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;

      recorder.ondataavailable = event => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        setAudioUrl(URL.createObjectURL(blob));
        setVocalFileName('My recording.webm');
        stream.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      };

      recorder.start();
      setRecording(true);
      setRecordingTime(0);
      timerRef.current = setInterval(() => setRecordingTime(value => value + 1), 1000);
      notify('Recording started.');
    } catch {
      notify('Microphone permission was not granted.');
    }
  };

  const stopRecording = () => {
    if (recorderRef.current?.state === 'recording') recorderRef.current.stop();
    if (timerRef.current) clearInterval(timerRef.current);
    setRecording(false);
  };

  const formatTime = (seconds: number) =>
    `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;

  const lyrics = [
    `TITLE: ${songTitle || 'Untitled Song'}`,
    '',
    'VERSE 1',
    verse1,
    '',
    'CHORUS',
    chorus,
    '',
    'VERSE 2',
    verse2,
    '',
    'BRIDGE',
    bridge
  ].join('\n');

  const copyLyrics = async () => {
    try {
      await navigator.clipboard.writeText(lyrics);
      notify('Lyrics copied.');
    } catch {
      notify('Copy is not available in this browser.');
    }
  };

  const saveLyrics = () => {
    const blob = new Blob([lyrics], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${songTitle || 'my-song'}-lyrics.txt`;
    link.click();
    URL.revokeObjectURL(url);
    notify('Lyrics downloaded.');
  };

  const addProject = () => {
    const newProject = {
      id: Date.now(),
      title: prompt.trim().slice(0, 35) || 'New Music Idea',
      genre,
      duration: 'Not generated',
      date: 'Just added',
      emoji: '🎵'
    };
    setProjects(current => [newProject, ...current]);
    notify('Music idea saved to Your Creations.');
  };

  const filteredProjects = projects.filter(project =>
    `${project.title} ${project.genre}`.toLowerCase().includes(projectSearch.toLowerCase())
  );

  const filteredInstruments = instruments.filter(instrument => {
    const matchesCategory = instrumentCategory === 'All' || instrument.category === instrumentCategory;
    const matchesSearch = `${instrument.name} ${instrument.description} ${instrument.category}`
      .toLowerCase().includes(instrumentSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const navItems: { id: Page; label: string; icon: React.ElementType }[] = [
    { id: 'creation', label: 'Music Creation', icon: Home },
    { id: 'instruments', label: 'Instrument Library', icon: Drum },
    { id: 'creations', label: 'Your Creations', icon: Heart },
    { id: 'discover', label: 'Discover Music', icon: Compass },
    { id: 'lyrics', label: 'Songwriting Centre', icon: PenLine },
    { id: 'vocals', label: 'Vocal Studio', icon: Mic }
  ];

  const pageTitles: Record<Page, string> = {
    creation: 'Music Creation',
    instruments: 'Instrument Library',
    creations: 'Your Creations',
    discover: 'Discover Music',
    lyrics: 'Songwriting Centre',
    vocals: 'Vocal Studio'
  };

  const selectPage = (page: Page) => {
    setActivePage(page);
    setShowSettings(false);
    setShowNotifications(false);
  };

  const SectionTitle = ({ title, subtitle }: { title: string; subtitle?: string }) => (
    <div className="mb-6">
      <h2 className="text-xl font-bold text-white">{title}</h2>
      {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
    </div>
  );

  const Field = ({
    label,
    value,
    onChange,
    options
  }: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    options: string[];
  }) => (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-300">{label}</span>
      <select
        value={value}
        onChange={event => onChange(event.target.value)}
        className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-3 text-sm text-white outline-none focus:border-violet-500"
      >
        {options.map(option => <option key={option}>{option}</option>)}
      </select>
    </label>
  );

  return (
    <div className="min-h-screen bg-[#080b14] text-white">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#0c1020] p-5 lg:flex lg:flex-col">
          <button onClick={() => selectPage('creation')} className="mb-9 flex items-center gap-3 text-left">
            <div className="rounded-xl bg-violet-600 p-2.5"><AudioWaveform size={23} /></div>
            <div>
              <div className="text-lg font-bold tracking-wide">NOVA AI</div>
              <div className="text-xs text-slate-400">Music Studio</div>
            </div>
          </button>

          <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">Workspace</div>
          <nav className="space-y-1">
            {navItems.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => selectPage(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${
                    activePage === item.id
                      ? 'bg-violet-600/20 text-violet-300'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                  {activePage === item.id && <ChevronRight className="ml-auto" size={16} />}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto rounded-2xl border border-violet-400/20 bg-violet-500/10 p-4">
            <Crown className="mb-3 text-violet-300" size={23} />
            <h3 className="font-semibold">NOVA Pro</h3>
            <p className="mt-1 text-xs leading-5 text-slate-400">Unlock advanced creative tools and production features.</p>
            <button onClick={() => notify('Subscription options will be connected later.')} className="mt-4 w-full rounded-lg bg-violet-600 px-3 py-2 text-sm font-semibold">
              Explore Pro
            </button>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#080b14]/95 px-4 py-4 backdrop-blur-xl md:px-8">
            <div>
              <div className="text-xs text-slate-500">NOVA AI / Creative Studio</div>
              <h1 className="mt-1 text-lg font-bold">{pageTitles[activePage]}</h1>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setShowNotifications(value => !value)} className="rounded-xl border border-white/10 p-2.5 text-slate-300 hover:bg-white/5">
                <Bell size={18} />
              </button>
              <button onClick={() => setShowSettings(value => !value)} className="rounded-xl border border-white/10 p-2.5 text-slate-300 hover:bg-white/5">
                <Settings size={18} />
              </button>
            </div>
          </header>

          {showNotifications && (
            <div className="absolute right-5 top-20 z-30 w-72 rounded-2xl border border-white/10 bg-[#151a2b] p-4 shadow-xl">
              <div className="mb-2 font-semibold">Notifications</div>
              <p className="text-sm text-slate-400">You are all caught up.</p>
            </div>
          )}

          {showSettings && (
            <div className="mx-4 mt-4 rounded-xl border border-white/10 bg-[#111729] p-4 md:mx-8">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Music Studio Settings</h3>
                <button onClick={() => setShowSettings(false)}><X size={18} /></button>
              </div>
              <p className="mt-2 text-sm text-slate-400">Studio preferences and connected music services will appear here.</p>
            </div>
          )}

          <div className="mx-auto max-w-7xl px-4 py-7 pb-28 md:px-8">
            {activePage === 'creation' && (
              <div className="space-y-8">
                <section className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-950 via-[#171735] to-[#101b31] p-6 md:p-10">
                  <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />
                  <div className="relative max-w-2xl">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-white/5 px-3 py-1.5 text-xs text-violet-200">
                      <Sparkles size={14} /> AI-powered music workspace
                    </div>
                    <h2 className="text-3xl font-bold leading-tight md:text-4xl">Create music without limits.</h2>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">Describe the sound in your imagination and prepare your next music project.</p>

                    <textarea
                      value={prompt}
                      onChange={event => setPrompt(event.target.value)}
                      placeholder="Example: Create an uplifting Afrobeats song with African percussion, warm piano and a memorable melody..."
                      className="mt-7 min-h-32 w-full resize-y rounded-2xl border border-white/10 bg-black/25 p-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-violet-400"
                    />

                    <div className="mt-4 flex flex-wrap gap-3">
                      <button onClick={generateMusic} className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold hover:bg-violet-500">
                        <WandSparkles size={17} /> Prepare music
                      </button>
                      <button onClick={addProject} className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold hover:bg-white/5">
                        <Save size={17} /> Save idea
                      </button>
                    </div>
                  </div>
                </section>

                <section>
                  <SectionTitle title="Music configuration" subtitle="Set the direction for your music project." />
                  <div className="grid gap-4 rounded-2xl border border-white/10 bg-[#101526] p-5 sm:grid-cols-2 lg:grid-cols-3">
                    <Field label="Genre" value={genre} onChange={setGenre} options={genres} />
                    <Field label="Mood" value={mood} onChange={setMood} options={moods} />
                    <Field label="Vocals" value={vocals} onChange={setVocals} options={['With vocals', 'Instrumental', 'Background vocals']} />
                    <Field label="Duration" value={duration} onChange={setDuration} options={['30 seconds', '1 minute', '2 minutes', '3 minutes', '4 minutes', '5 minutes']} />
                    <Field label="Tempo" value={tempo} onChange={setTempo} options={['Slow', 'Medium', 'Fast', 'Very fast']} />
                  </div>
                </section>

                <section className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-[#101526] p-5">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-sky-500/15 p-3 text-sky-300"><UploadCloud size={22} /></div>
                      <div><h3 className="font-semibold">Reference audio</h3><p className="text-xs text-slate-400">Add audio for your project reference.</p></div>
                    </div>
                    <input ref={musicInputRef} type="file" accept="audio/*" className="hidden" onChange={handleMusicUpload} />
                    <button onClick={() => musicInputRef.current?.click()} className="mt-5 w-full rounded-xl border border-dashed border-white/20 px-4 py-4 text-sm text-slate-300 hover:border-violet-400">
                      <Plus className="mr-2 inline" size={17} /> Upload audio
                    </button>
                    {uploadedFile && <p className="mt-3 break-all text-xs text-emerald-300">{uploadedFile}</p>}
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#101526] p-5">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-orange-500/15 p-3 text-orange-300"><Drum size={22} /></div>
                      <div><h3 className="font-semibold">Instrument Library</h3><p className="text-xs text-slate-400">Explore instruments and sound categories.</p></div>
                    </div>
                    <button onClick={() => selectPage('instruments')} className="mt-5 flex w-full items-center justify-between rounded-xl border border-white/10 px-4 py-4 text-sm hover:bg-white/5">
                      Browse instruments <ArrowRight size={17} />
                    </button>
                  </div>
                </section>

                <section>
                  <SectionTitle title="Quick genre selection" subtitle="Choose a starting point for your next track." />
                  <div className="flex flex-wrap gap-2">
                    {genres.map(item => (
                      <button key={item} onClick={() => setGenre(item)} className={`rounded-full border px-4 py-2 text-sm ${genre === item ? 'border-violet-400 bg-violet-500/20 text-violet-200' : 'border-white/10 text-slate-400 hover:bg-white/5'}`}>
                        {item}
                      </button>
                    ))}
                  </div>
                </section>

                <section className="grid gap-4 md:grid-cols-3">
                  {[
                    { title: 'Songwriting Centre', description: 'Write lyrics and develop song ideas.', icon: PenLine, page: 'lyrics' as Page },
                    { title: 'Vocal Studio', description: 'Record or upload your vocal audio.', icon: Mic, page: 'vocals' as Page },
                    { title: 'Your Creations', description: 'View your saved music ideas.', icon: FolderOpen, page: 'creations' as Page }
                  ].map(item => {
                    const Icon = item.icon;
                    return (
                      <button key={item.title} onClick={() => selectPage(item.page)} className="rounded-2xl border border-white/10 bg-[#101526] p-5 text-left transition hover:border-violet-400/40">
                        <Icon className="mb-4 text-violet-300" size={24} />
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="mt-1 text-sm text-slate-400">{item.description}</p>
                        <div className="mt-4 flex items-center gap-2 text-sm text-violet-300">Open workspace <ArrowRight size={15} /></div>
                      </button>
                    );
                  })}
                </section>
              </div>
            )}

            {activePage === 'instruments' && (
              <div>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-bold">Instrument Library</h2>
                    <p className="mt-1 text-sm text-slate-400">Explore sounds for your music arrangements.</p>
                  </div>
                  <button onClick={() => selectPage('creation')} className="rounded-xl border border-white/10 px-4 py-2 text-sm hover:bg-white/5">
                    <X className="mr-2 inline" size={16} /> Back to Studio
                  </button>
                </div>

                <div className="mb-5 flex flex-col gap-3 md:flex-row">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 text-slate-500" size={18} />
                    <input value={instrumentSearch} onChange={event => setInstrumentSearch(event.target.value)} placeholder="Search instruments..." className="w-full rounded-xl border border-white/10 bg-[#101526] py-3 pl-10 pr-4 text-sm outline-none focus:border-violet-400" />
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-400"><Filter size={17} /> {filteredInstruments.length} instruments</div>
                </div>

                <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
                  {instrumentCategories.map(category => (
                    <button key={category} onClick={() => setInstrumentCategory(category)} className={`shrink-0 rounded-full border px-4 py-2 text-xs ${instrumentCategory === category ? 'border-violet-400 bg-violet-500/20 text-violet-200' : 'border-white/10 text-slate-400 hover:bg-white/5'}`}>
                      {category}
                    </button>
                  ))}
                </div>

                {selectedInstrument && (
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-400/30 bg-violet-500/10 p-4">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{selectedInstrument.emoji}</span>
                      <div><div className="text-xs text-violet-300">Selected instrument</div><div className="font-semibold">{selectedInstrument.name}</div></div>
                    </div>
                    <button onClick={() => { setPrompt(value => `${value}${value ? ', ' : ''}${selectedInstrument.name}`); notify('Instrument added to your music brief.'); }} className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold">
                      Add to music brief
                    </button>
                  </div>
                )}

                {filteredInstruments.length === 0 ? (
                  <div className="rounded-2xl border border-white/10 bg-[#101526] p-10 text-center text-slate-400">No instruments match your search.</div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredInstruments.map(instrument => (
                      <button key={instrument.id} onClick={() => { setSelectedInstrument(instrument); notify(`${instrument.name} selected.`); }} className={`rounded-2xl border p-5 text-left transition hover:-translate-y-0.5 hover:border-violet-400/50 ${selectedInstrument?.id === instrument.id ? 'border-violet-400 bg-violet-500/10' : 'border-white/10 bg-[#101526]'}`}>
                        <div className="mb-4 flex items-center justify-between">
                          <span className="text-4xl">{instrument.emoji}</span>
                          <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-400">{instrument.sound}</span>
                        </div>
                        <h3 className="font-semibold">{instrument.name}</h3>
                        <p className="mt-1 text-xs text-violet-300">{instrument.category}</p>
                        <p className="mt-3 text-sm leading-5 text-slate-400">{instrument.description}</p>
                        <div className="mt-5 flex items-center justify-between text-sm text-violet-300">
                          Select instrument <ChevronRight size={17} />
                        </div>
                      </button>
                    ))}
                  </div>
                )}
                <p className="mt-6 text-xs text-slate-500">Instrument selection currently updates your music brief. Actual instrument playback and sound generation require an audio engine integration.</p>
              </div>
            )}

            {activePage === 'lyrics' && (
              <div>
                <SectionTitle title="Songwriting Centre" subtitle="Develop your song concept and organise your lyrics." />
                <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
                  <div className="space-y-4 rounded-2xl border border-white/10 bg-[#101526] p-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block"><span className="mb-2 block text-sm text-slate-400">Song title</span><input value={songTitle} onChange={event => setSongTitle(event.target.value)} placeholder="Enter song title" className="w-full rounded-xl border border-white/10 bg-slate-900 p-3 text-sm outline-none focus:border-violet-400" /></label>
                      <label className="block"><span className="mb-2 block text-sm text-slate-400">Language</span><select value={songLanguage} onChange={event => setSongLanguage(event.target.value)} className="w-full rounded-xl border border-white/10 bg-slate-900 p-3 text-sm"><option>English</option><option>Luganda</option><option>Swahili</option><option>French</option><option>Other</option></select></label>
                    </div>
                    <label className="block"><span className="mb-2 block text-sm text-slate-400">Song theme or message</span><textarea value={songTheme} onChange={event => setSongTheme(event.target.value)} placeholder="What is your song about?" className="min-h-20 w-full rounded-xl border border-white/10 bg-slate-900 p-3 text-sm outline-none focus:border-violet-400" /></label>

                    {[
                      { title: 'Verse 1', value: verse1, set: setVerse1, placeholder: 'Start your story...' },
                      { title: 'Chorus', value: chorus, set: setChorus, placeholder: 'Write your main hook...' },
                      { title: 'Verse 2', value: verse2, set: setVerse2, placeholder: 'Continue the story...' },
                      { title: 'Bridge', value: bridge, set: setBridge, placeholder: 'Add a new musical idea...' }
                    ].map(section => (
                      <label key={section.title} className="block">
                        <span className="mb-2 block text-sm font-semibold text-slate-300">{section.title}</span>
                        <textarea value={section.value} onChange={event => section.set(event.target.value)} placeholder={section.placeholder} className="min-h-28 w-full rounded-xl border border-white/10 bg-slate-900 p-3 text-sm outline-none focus:border-violet-400" />
                      </label>
                    ))}

                    <div className="flex flex-wrap gap-2">
                      <button onClick={copyLyrics} className="rounded-xl border border-white/10 px-4 py-3 text-sm"><Copy className="mr-2 inline" size={16} /> Copy lyrics</button>
                      <button onClick={saveLyrics} className="rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold"><Download className="mr-2 inline" size={16} /> Download lyrics</button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-2xl border border-white/10 bg-[#101526] p-5">
                      <Sparkles className="mb-3 text-violet-300" size={24} />
                      <h3 className="font-semibold">AI songwriting assistant</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-400">Your song theme and lyrics are ready to be used with a connected writing model.</p>
                      <button onClick={() => notify('Connect an AI writing API to activate lyric suggestions.')} className="mt-4 w-full rounded-xl border border-violet-400/30 bg-violet-500/10 px-4 py-3 text-sm text-violet-200">
                        <WandSparkles className="mr-2 inline" size={16} /> Request lyric ideas
                      </button>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-[#101526] p-5">
                      <h3 className="font-semibold">Song details</h3>
                      <div className="mt-4 space-y-3 text-sm">
                        <div className="flex justify-between gap-3"><span className="text-slate-400">Title</span><span>{songTitle || 'Untitled'}</span></div>
                        <div className="flex justify-between gap-3"><span className="text-slate-400">Language</span><span>{songLanguage}</span></div>
                        <div className="flex justify-between gap-3"><span className="text-slate-400">Theme</span><span className="max-w-36 truncate">{songTheme || 'Not set'}</span></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activePage === 'vocals' && (
              <div>
                <SectionTitle title="Vocal Studio" subtitle="Record or upload audio and configure your vocal workflow." />
                <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                  <div className="rounded-2xl border border-white/10 bg-[#101526] p-6">
                    <div className="mb-6 flex items-center justify-between">
                      <div><h3 className="font-semibold">Recording workspace</h3><p className="mt-1 text-xs text-slate-400">Use your microphone or upload an audio file.</p></div>
                      <div className="rounded-xl bg-violet-500/15 p-3 text-violet-300"><AudioWaveform size={23} /></div>
                    </div>
                    <div className="flex min-h-48 items-center justify-center rounded-2xl border border-white/10 bg-[#080d19]">
                      <div className="text-center">
                        <div className="mb-4 flex items-center justify-center gap-1">
                          {Array.from({ length: 25 }, (_, index) => (
                            <div key={index} className="w-1.5 rounded-full bg-violet-400/80" style={{ height: `${12 + ((index * 17) % 55)}px` }} />
                          ))}
                        </div>
                        <div className="text-2xl font-bold tabular-nums">{formatTime(recordingTime)}</div>
                        <p className="mt-1 text-xs text-slate-500">{recording ? 'Recording in progress' : 'Ready to record'}</p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap justify-center gap-3">
                      {!recording ? (
                        <button onClick={startRecording} className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold"><Mic2 className="mr-2 inline" size={17} /> Start recording</button>
                      ) : (
                        <button onClick={stopRecording} className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold"><Square className="mr-2 inline" size={16} /> Stop recording</button>
                      )}
                      <input ref={vocalInputRef} type="file" accept="audio/*" className="hidden" onChange={handleVocalUpload} />
                      <button onClick={() => vocalInputRef.current?.click()} className="rounded-xl border border-white/10 px-5 py-3 text-sm"><UploadCloud className="mr-2 inline" size={17} /> Upload audio</button>
                    </div>

                    {vocalFileName && (
                      <div className="mt-5 rounded-xl border border-white/10 bg-black/20 p-4">
                        <div className="flex items-center gap-2 text-sm"><FileText size={17} className="text-violet-300" /> <span className="break-all">{vocalFileName}</span></div>
                        {audioUrl && <audio ref={audioRef} src={audioUrl} controls className="mt-3 w-full" />}
                      </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-2xl border border-white/10 bg-[#101526] p-5">
                      <h3 className="mb-4 font-semibold">Vocal configuration</h3>
                      <div className="space-y-4">
                        <Field label="Voice type" value={voiceType} onChange={setVoiceType} options={['Natural', 'Soft', 'Powerful', 'Airy', 'Deep']} />
                        <Field label="Vocal style" value={vocalStyle} onChange={setVocalStyle} options={['Melodic', 'Rap', 'Singing', 'Spoken word', 'Choir']} />
                        <Field label="Effect preset" value={vocalEffect} onChange={setVocalEffect} options={['Studio Clean', 'Warm', 'Room Reverb', 'Wide Vocal', 'Vintage']} />
                      </div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-[#101526] p-5">
                      <h3 className="font-semibold">Vocal setup summary</h3>
                      <div className="mt-4 space-y-3 text-sm text-slate-300">
                        <div className="flex justify-between"><span className="text-slate-500">Voice</span>{voiceType}</div>
                        <div className="flex justify-between"><span className="text-slate-500">Style</span>{vocalStyle}</div>
                        <div className="flex justify-between"><span className="text-slate-500">Preset</span>{vocalEffect}</div>
                      </div>
                      <button onClick={() => notify('Vocal settings saved for this session.')} className="mt-5 w-full rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold"><Save className="mr-2 inline" size={16} /> Save vocal settings</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activePage === 'creations' && (
              <div>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <div><h2 className="text-2xl font-bold">Your Creations</h2><p className="mt-1 text-sm text-slate-400">Your saved music ideas and projects.</p></div>
                  <button onClick={() => selectPage('creation')} className="rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold"><Plus className="mr-2 inline" size={16} /> New project</button>
                </div>
                <div className="relative mb-6 max-w-lg">
                  <Search className="absolute left-3 top-3 text-slate-500" size={18} />
                  <input value={projectSearch} onChange={event => setProjectSearch(event.target.value)} placeholder="Search your projects..." className="w-full rounded-xl border border-white/10 bg-[#101526] py-3 pl-10 pr-4 text-sm outline-none focus:border-violet-400" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredProjects.map(project => (
                    <div key={project.id} className="rounded-2xl border border-white/10 bg-[#101526] p-5">
                      <div className="mb-5 flex h-32 items-center justify-center rounded-xl bg-gradient-to-br from-violet-900/60 to-slate-900 text-5xl">{project.emoji}</div>
                      <div className="flex items-start justify-between gap-3">
                        <div><h3 className="font-semibold">{project.title}</h3><p className="mt-1 text-xs text-slate-400">{project.genre} · {project.duration}</p></div>
                        <button onClick={() => { setProjects(current => current.filter(item => item.id !== project.id)); notify('Project removed.'); }} className="text-slate-500 hover:text-red-300"><Trash2 size={17} /></button>
                      </div>
                      <p className="mt-3 text-xs text-slate-500">{project.date}</p>
                    </div>
                  ))}
                </div>
                {filteredProjects.length === 0 && <p className="rounded-xl border border-white/10 p-8 text-center text-sm text-slate-400">No projects found.</p>}
              </div>
            )}

            {activePage === 'discover' && (
              <div>
                <SectionTitle title="Discover Music" subtitle="Explore genres and find inspiration for your next creation." />
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {[
                    { name: 'Afrobeats', emoji: '🌍', description: 'Modern African rhythms and melodies.' },
                    { name: 'Amapiano', emoji: '🎹', description: 'South African-inspired electronic grooves.' },
                    { name: 'Hip Hop', emoji: '🎤', description: 'Beats, rhythm and expressive storytelling.' },
                    { name: 'R&B', emoji: '💜', description: 'Melodic sounds and soulful arrangements.' },
                    { name: 'Gospel', emoji: '🙌', description: 'Inspirational music and uplifting harmonies.' },
                    { name: 'Electronic', emoji: '⚡', description: 'Creative digital sounds and dance rhythms.' },
                    { name: 'Jazz', emoji: '🎷', description: 'Expressive instruments and rich harmonies.' },
                    { name: 'Afro Fusion', emoji: '🥁', description: 'A blend of African and global sounds.' },
                    { name: 'Cinematic', emoji: '🎬', description: 'Atmospheric sounds for visual storytelling.' }
                  ].map(item => (
                    <button key={item.name} onClick={() => { setGenre(item.name); selectPage('creation'); }} className="rounded-2xl border border-white/10 bg-[#101526] p-5 text-left transition hover:border-violet-400/50">
                      <div className="mb-4 text-4xl">{item.emoji}</div>
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="mt-2 text-sm text-slate-400">{item.description}</p>
                      <div className="mt-4 flex items-center gap-2 text-sm text-violet-300">Create with this genre <ArrowRight size={15} /></div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <nav className="fixed bottom-0 left-0 right-0 z-20 grid grid-cols-5 border-t border-white/10 bg-[#0c1020]/95 px-1 py-2 backdrop-blur-xl lg:hidden">
            {[
              { id: 'creation' as Page, label: 'Create', icon: Home },
              { id: 'instruments' as Page, label: 'Sounds', icon: Drum },
              { id: 'creations' as Page, label: 'Projects', icon: Heart },
              { id: 'lyrics' as Page, label: 'Lyrics', icon: PenLine },
              { id: 'vocals' as Page, label: 'Vocals', icon: Mic }
            ].map(item => {
              const Icon = item.icon;
              return (
                <button key={item.id} onClick={() => selectPage(item.id)} className={`flex flex-col items-center gap-1 py-1 text-[10px] ${activePage === item.id ? 'text-violet-300' : 'text-slate-500'}`}>
                  <Icon size={19} />{item.label}
                </button>
              );
            })}
          </nav>
        </main>
      </div>

      {notice && (
        <div className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-white/10 bg-[#20263a] px-5 py-3 text-center text-sm text-white shadow-2xl lg:bottom-6">
          <CheckCircle2 className="mr-2 inline text-emerald-400" size={17} />{notice}
        </div>
      )}
    </div>
  );
}
