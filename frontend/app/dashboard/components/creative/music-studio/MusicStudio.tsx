'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AudioWaveform, Home, Heart, Compass, Settings, Mic, UploadCloud,
  Sparkles, Search, Bell, ChevronRight, ArrowRight, Plus, Crown,
  WandSparkles, PenLine, Copy, Save, FileText, CheckCircle2,
  Drum, Download, Filter, Mic2, Square, Trash2, SlidersHorizontal,
  Layers, Pencil, FolderOpen, Music2, X, Clock3
} from 'lucide-react';

import MusicTimeline from './components/MusicTimeline';
import MusicSettingsUpload from './components/MusicSettingsUpload';

type Page =
  | 'creation' | 'instruments' | 'creations' | 'discover'
  | 'lyrics' | 'vocals' | 'timeline' | 'settings';

type InstrumentCategory =
  | 'All' | 'Drums & Percussion' | 'Keys & Piano'
  | 'Guitars & Bass' | 'Synthesizers'
  | 'African Instruments' | 'Cinematic & Ambient' | 'Effects';

type Instrument = {
  id: string;
  name: string;
  category: Exclude<InstrumentCategory, 'All'>;
  description: string;
  emoji: string;
  sound: string;
};

type ProjectSnapshot = {
  prompt: string;
  genre: string;
  mood: string;
  vocals: string;
  duration: string;
  tempo: string;
  uploadedFile: string;
  selectedInstrumentId: string | null;
  songTitle: string;
  songTheme: string;
  songLanguage: string;
  verse1: string;
  chorus: string;
  verse2: string;
  bridge: string;
  voiceType: string;
  vocalStyle: string;
  vocalEffect: string;
  vocalFileName: string;
  recordingTime: number;
};

type Project = {
  id: number;
  title: string;
  genre: string;
  duration: string;
  date: string;
  emoji: string;
  snapshot?: ProjectSnapshot;
};

const STORAGE_KEY = 'nova_music_studio_v1';

const instrumentCategories: InstrumentCategory[] = [
  'All', 'Drums & Percussion', 'Keys & Piano', 'Guitars & Bass',
  'Synthesizers', 'African Instruments', 'Cinematic & Ambient', 'Effects'
];

const instruments: Instrument[] = [
  { id: 'i1', name: 'Studio Drum Kit', category: 'Drums & Percussion', description: 'Acoustic drum sounds for modern songs.', emoji: '🥁', sound: 'Punchy rhythm' },
  { id: 'i2', name: 'Electronic Drums', category: 'Drums & Percussion', description: 'Electronic beats for dance and pop.', emoji: '🎛️', sound: 'Electronic rhythm' },
  { id: 'i3', name: 'Congas', category: 'Drums & Percussion', description: 'Warm hand percussion.', emoji: '🪘', sound: 'Hand percussion' },
  { id: 'i4', name: 'Shakers', category: 'Drums & Percussion', description: 'Light rhythmic textures.', emoji: '🥁', sound: 'Soft percussion' },
  { id: 'i5', name: 'Grand Piano', category: 'Keys & Piano', description: 'Expressive piano tones.', emoji: '🎹', sound: 'Acoustic keys' },
  { id: 'i6', name: 'Electric Piano', category: 'Keys & Piano', description: 'Smooth electric keyboard tones.', emoji: '🎹', sound: 'Electric keys' },
  { id: 'i7', name: 'Vintage Organ', category: 'Keys & Piano', description: 'Classic soulful organ tones.', emoji: '🎹', sound: 'Organ' },
  { id: 'i8', name: 'Acoustic Guitar', category: 'Guitars & Bass', description: 'Natural guitar chords and melodies.', emoji: '🎸', sound: 'Acoustic strings' },
  { id: 'i9', name: 'Electric Guitar', category: 'Guitars & Bass', description: 'Electric guitar leads and riffs.', emoji: '🎸', sound: 'Electric strings' },
  { id: 'i10', name: 'Bass Guitar', category: 'Guitars & Bass', description: 'Low-frequency musical foundation.', emoji: '🎸', sound: 'Bass' },
  { id: 'i11', name: 'Analog Synth', category: 'Synthesizers', description: 'Classic electronic lead sounds.', emoji: '🎚️', sound: 'Analog synthesis' },
  { id: 'i12', name: 'Digital Synth', category: 'Synthesizers', description: 'Modern digital textures.', emoji: '🎛️', sound: 'Digital synthesis' },
  { id: 'i13', name: 'African Talking Drum', category: 'African Instruments', description: 'Traditional African-inspired rhythm.', emoji: '🪘', sound: 'African percussion' },
  { id: 'i14', name: 'Adungu', category: 'African Instruments', description: 'East African harp-inspired sound.', emoji: '🎼', sound: 'Traditional strings' },
  { id: 'i15', name: 'Endongo', category: 'African Instruments', description: 'Traditional East African lyre sound.', emoji: '🎶', sound: 'Traditional lyre' },
  { id: 'i16', name: 'Mbira', category: 'African Instruments', description: 'Bright thumb-piano-inspired tones.', emoji: '🎵', sound: 'Traditional keys' },
  { id: 'i17', name: 'Cinematic Strings', category: 'Cinematic & Ambient', description: 'Atmospheric orchestral textures.', emoji: '🎻', sound: 'Orchestral' },
  { id: 'i18', name: 'Ambient Pad', category: 'Cinematic & Ambient', description: 'Soft soundscapes and backgrounds.', emoji: '🌌', sound: 'Atmospheric' },
  { id: 'i19', name: 'Sound Effects', category: 'Effects', description: 'Creative production sound effects.', emoji: '✨', sound: 'Sound design' },
  { id: 'i20', name: 'Transitions', category: 'Effects', description: 'Transition sounds for arrangements.', emoji: '🔊', sound: 'Transitions' }
];

const demoProjects: Project[] = [
  { id: 1, title: 'Midnight Dreams', genre: 'Afrobeats', duration: '3:24', date: 'Recently created', emoji: '🌙' },
  { id: 2, title: 'Golden Memories', genre: 'R&B', duration: '2:58', date: 'Recently created', emoji: '✨' },
  { id: 3, title: 'African Sunrise', genre: 'Afro Fusion', duration: '4:02', date: 'Recently created', emoji: '🌅' },
  { id: 4, title: 'Future Sounds', genre: 'Electronic', duration: '3:12', date: 'Recently created', emoji: '🚀' }
];

const genres = [
  'Afrobeats', 'Amapiano', 'Hip Hop', 'R&B', 'Gospel',
  'Pop', 'Dancehall', 'Afro Fusion', 'Electronic', 'Jazz'
];

const moods = [
  'Happy', 'Energetic', 'Romantic', 'Calm',
  'Sad', 'Motivational', 'Dark', 'Cinematic'
];

const validPages: Page[] = [
  'creation', 'instruments', 'creations', 'discover',
  'lyrics', 'vocals', 'timeline', 'settings'
];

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

  const [projects, setProjects] = useState<Project[]>(demoProjects);
  const [projectSearch, setProjectSearch] = useState('');
  const [activeProjectId, setActiveProjectId] = useState<number | null>(null);
  const [renameProjectId, setRenameProjectId] = useState<number | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [deleteProjectId, setDeleteProjectId] = useState<number | null>(null);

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
  const [showNotifications, setShowNotifications] = useState(false);

  const [hasLoadedSavedData, setHasLoadedSavedData] = useState(false);
  const [autoSaveStatus, setAutoSaveStatus] = useState('Loading saved projects...');

  const musicInputRef = useRef<HTMLInputElement>(null);
  const vocalInputRef = useRef<HTMLInputElement>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const notify = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 3000);
  };

  const createSnapshot = (): ProjectSnapshot => ({
    prompt,
    genre,
    mood,
    vocals,
    duration,
    tempo,
    uploadedFile,
    selectedInstrumentId: selectedInstrument?.id || null,
    songTitle,
    songTheme,
    songLanguage,
    verse1,
    chorus,
    verse2,
    bridge,
    voiceType,
    vocalStyle,
    vocalEffect,
    vocalFileName,
    recordingTime
  });

  const restoreSnapshot = (snapshot?: ProjectSnapshot, fallbackGenre = 'Afrobeats', fallbackTitle = '') => {
    if (!snapshot) {
      setPrompt(fallbackTitle);
      setGenre(fallbackGenre);
      setMood('Energetic');
      setVocals('With vocals');
      setDuration('3 minutes');
      setTempo('Medium');
      setUploadedFile('');
      setSelectedInstrument(null);
      setSongTitle('');
      setSongTheme('');
      setSongLanguage('English');
      setVerse1('');
      setChorus('');
      setVerse2('');
      setBridge('');
      setVoiceType('Natural');
      setVocalStyle('Melodic');
      setVocalEffect('Studio Clean');
      setVocalFileName('');
      setRecordingTime(0);
      return;
    }

    setPrompt(snapshot.prompt || '');
    setGenre(snapshot.genre || fallbackGenre);
    setMood(snapshot.mood || 'Energetic');
    setVocals(snapshot.vocals || 'With vocals');
    setDuration(snapshot.duration || '3 minutes');
    setTempo(snapshot.tempo || 'Medium');
    setUploadedFile(snapshot.uploadedFile || '');
    setSelectedInstrument(
      instruments.find(item => item.id === snapshot.selectedInstrumentId) || null
    );
    setSongTitle(snapshot.songTitle || '');
    setSongTheme(snapshot.songTheme || '');
    setSongLanguage(snapshot.songLanguage || 'English');
    setVerse1(snapshot.verse1 || '');
    setChorus(snapshot.chorus || '');
    setVerse2(snapshot.verse2 || '');
    setBridge(snapshot.bridge || '');
    setVoiceType(snapshot.voiceType || 'Natural');
    setVocalStyle(snapshot.vocalStyle || 'Melodic');
    setVocalEffect(snapshot.vocalEffect || 'Studio Clean');
    setVocalFileName(snapshot.vocalFileName || '');
    setRecordingTime(snapshot.recordingTime || 0);

    // Audio file contents are not stored in localStorage.
    setAudioUrl('');
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      streamRef.current?.getTracks().forEach(track => track.stop());
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  // Restore the saved workspace and existing projects.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const data: unknown = JSON.parse(saved);

        if (data && typeof data === 'object') {
          const value = data as Record<string, unknown>;

          if (typeof value.activePage === 'string' && validPages.includes(value.activePage as Page)) {
            setActivePage(value.activePage as Page);
          }

          if (typeof value.prompt === 'string') setPrompt(value.prompt);
          if (typeof value.genre === 'string') setGenre(value.genre);
          if (typeof value.mood === 'string') setMood(value.mood);
          if (typeof value.vocals === 'string') setVocals(value.vocals);
          if (typeof value.duration === 'string') setDuration(value.duration);
          if (typeof value.tempo === 'string') setTempo(value.tempo);
          if (typeof value.uploadedFile === 'string') setUploadedFile(value.uploadedFile);

          if (Array.isArray(value.projects)) {
            const safeProjects = value.projects.filter((project): project is Project => {
              if (!project || typeof project !== 'object') return false;
              const item = project as Record<string, unknown>;
              return (
                typeof item.id === 'number' &&
                typeof item.title === 'string' &&
                typeof item.genre === 'string' &&
                typeof item.duration === 'string' &&
                typeof item.date === 'string' &&
                typeof item.emoji === 'string'
              );
            });
            setProjects(safeProjects);
          }

          if (typeof value.projectSearch === 'string') setProjectSearch(value.projectSearch);
          if (typeof value.activeProjectId === 'number') setActiveProjectId(value.activeProjectId);

          if (typeof value.selectedInstrumentId === 'string') {
            setSelectedInstrument(
              instruments.find(item => item.id === value.selectedInstrumentId) || null
            );
          }

          if (typeof value.instrumentSearch === 'string') setInstrumentSearch(value.instrumentSearch);

          if (
            typeof value.instrumentCategory === 'string' &&
            instrumentCategories.includes(value.instrumentCategory as InstrumentCategory)
          ) {
            setInstrumentCategory(value.instrumentCategory as InstrumentCategory);
          }

          if (typeof value.songTitle === 'string') setSongTitle(value.songTitle);
          if (typeof value.songTheme === 'string') setSongTheme(value.songTheme);
          if (typeof value.songLanguage === 'string') setSongLanguage(value.songLanguage);
          if (typeof value.verse1 === 'string') setVerse1(value.verse1);
          if (typeof value.chorus === 'string') setChorus(value.chorus);
          if (typeof value.verse2 === 'string') setVerse2(value.verse2);
          if (typeof value.bridge === 'string') setBridge(value.bridge);

          if (typeof value.voiceType === 'string') setVoiceType(value.voiceType);
          if (typeof value.vocalStyle === 'string') setVocalStyle(value.vocalStyle);
          if (typeof value.vocalEffect === 'string') setVocalEffect(value.vocalEffect);
          if (typeof value.vocalFileName === 'string') setVocalFileName(value.vocalFileName);
          if (typeof value.recordingTime === 'number') setRecordingTime(value.recordingTime);
        }
      }

      setAutoSaveStatus('Saved on this device');
    } catch (error) {
      console.error('Could not restore Music Studio data:', error);
      setAutoSaveStatus('Could not load saved data');
    } finally {
      setHasLoadedSavedData(true);
    }
  }, []);

  // Keep the currently opened project's individual snapshot updated.
  useEffect(() => {
    if (!hasLoadedSavedData || activeProjectId === null) return;

    const snapshot = createSnapshot();

    setProjects(current => current.map(project => {
      if (project.id !== activeProjectId) return project;

      const previous = JSON.stringify(project.snapshot || {});
      const next = JSON.stringify(snapshot);

      if (previous === next) return project;

      return {
        ...project,
        genre,
        snapshot,
        date: 'Recently edited'
      };
    }));
  }, [
    hasLoadedSavedData,
    activeProjectId,
    prompt,
    genre,
    mood,
    vocals,
    duration,
    tempo,
    uploadedFile,
    selectedInstrument,
    songTitle,
    songTheme,
    songLanguage,
    verse1,
    chorus,
    verse2,
    bridge,
    voiceType,
    vocalStyle,
    vocalEffect,
    vocalFileName,
    recordingTime
  ]);

  // Save the complete workspace locally.
  useEffect(() => {
    if (!hasLoadedSavedData) return;

    const timeout = window.setTimeout(() => {
      try {
        const data = {
          activePage,
          prompt,
          genre,
          mood,
          vocals,
          duration,
          tempo,
          uploadedFile,
          projects,
          projectSearch,
          activeProjectId,
          selectedInstrumentId: selectedInstrument?.id || null,
          instrumentSearch,
          instrumentCategory,
          songTitle,
          songTheme,
          songLanguage,
          verse1,
          chorus,
          verse2,
          bridge,
          voiceType,
          vocalStyle,
          vocalEffect,
          vocalFileName,
          recordingTime,
          savedAt: new Date().toISOString()
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        setAutoSaveStatus('All changes saved');
      } catch (error) {
        console.error('Could not save Music Studio data:', error);
        setAutoSaveStatus('Unable to save on this device');
      }
    }, 500);

    return () => window.clearTimeout(timeout);
  }, [
    hasLoadedSavedData, activePage, prompt, genre, mood, vocals,
    duration, tempo, uploadedFile, projects, projectSearch,
    activeProjectId, selectedInstrument, instrumentSearch,
    instrumentCategory, songTitle, songTheme, songLanguage,
    verse1, chorus, verse2, bridge, voiceType, vocalStyle,
    vocalEffect, vocalFileName, recordingTime
  ]);

  const selectPage = (page: Page) => {
    setActivePage(page);
    setShowNotifications(false);
  };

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

    notify('Music brief prepared. Connect a music-generation API to generate audio.');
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
        setAudioUrl(URL.createObjectURL(blob));
        setVocalFileName('My recording.webm');
        stream.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      };

      recorder.start();
      setRecording(true);
      setRecordingTime(0);

      timerRef.current = setInterval(() => {
        setRecordingTime(value => value + 1);
      }, 1000);

      notify('Recording started.');
    } catch {
      notify('Microphone permission was not granted.');
    }
  };

  const stopRecording = () => {
    if (recorderRef.current?.state === 'recording') {
      recorderRef.current.stop();
    }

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
    const title = songTitle.trim() || prompt.trim().slice(0, 35) || 'New Music Idea';

    const newProject: Project = {
      id: Date.now(),
      title,
      genre,
      duration: 'Not generated',
      date: 'Just added',
      emoji: '🎵',
      snapshot: createSnapshot()
    };

    setProjects(current => [newProject, ...current]);
    setActiveProjectId(newProject.id);
    notify('New project saved.');
  };

  const saveCurrentProject = () => {
    if (activeProjectId === null) {
      addProject();
      return;
    }

    const snapshot = createSnapshot();

    setProjects(current => current.map(project =>
      project.id === activeProjectId
        ? { ...project, genre, snapshot, date: 'Recently edited' }
        : project
    ));

    notify('Project changes saved.');
  };

  const openProject = (project: Project) => {
    setActiveProjectId(project.id);
    restoreSnapshot(project.snapshot, project.genre, project.title);
    selectPage('creation');
    notify(`Opened "${project.title}".`);
  };

  const startRename = (project: Project) => {
    setRenameProjectId(project.id);
    setRenameValue(project.title);
  };

  const confirmRename = () => {
    const cleanName = renameValue.trim();

    if (!cleanName) {
      notify('Enter a project name first.');
      return;
    }

    setProjects(current => current.map(project =>
      project.id === renameProjectId
        ? { ...project, title: cleanName, date: 'Recently renamed' }
        : project
    ));

    setRenameProjectId(null);
    setRenameValue('');
    notify('Project renamed.');
  };

  const duplicateProject = (project: Project) => {
    const copy: Project = {
      ...project,
      id: Date.now(),
      title: `${project.title} (Copy)`,
      date: 'Just duplicated',
      snapshot: project.snapshot ? { ...project.snapshot } : undefined
    };

    setProjects(current => [copy, ...current]);
    notify('Project duplicated.');
  };

  const confirmDeleteProject = () => {
    if (deleteProjectId === null) return;

    setProjects(current => current.filter(project => project.id !== deleteProjectId));

    if (activeProjectId === deleteProjectId) {
      setActiveProjectId(null);
    }

    setDeleteProjectId(null);
    notify('Project deleted.');
  };

  const filteredProjects = projects.filter(project =>
    `${project.title} ${project.genre}`.toLowerCase().includes(projectSearch.toLowerCase())
  );

  const filteredInstruments = instruments.filter(instrument => {
    const matchesCategory =
      instrumentCategory === 'All' || instrument.category === instrumentCategory;

    const matchesSearch =
      `${instrument.name} ${instrument.description} ${instrument.category}`
        .toLowerCase()
        .includes(instrumentSearch.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const navItems: { id: Page; label: string; icon: React.ElementType }[] = [
    { id: 'creation', label: 'Music Creation', icon: Home },
    { id: 'instruments', label: 'Instrument Library', icon: Drum },
    { id: 'timeline', label: 'Music Timeline & Editing', icon: Layers },
    { id: 'creations', label: 'Your Creations', icon: Heart },
    { id: 'discover', label: 'Discover Music', icon: Compass },
    { id: 'lyrics', label: 'Songwriting Centre', icon: PenLine },
    { id: 'vocals', label: 'Vocal Studio', icon: Mic },
    { id: 'settings', label: 'Settings & Uploads', icon: SlidersHorizontal }
  ];

  const pageTitles: Record<Page, string> = {
    creation: 'Music Creation',
    instruments: 'Instrument Library',
    timeline: 'Music Timeline & Editing',
    creations: 'Your Creations',
    discover: 'Discover Music',
    lyrics: 'Songwriting Centre',
    vocals: 'Vocal Studio',
    settings: 'Music Settings & Upload Centre'
  };

  const SectionTitle = ({ title, subtitle }: { title: string; subtitle?: string }) => (
    <div className="mb-6">
      <h2 className="text-xl font-bold text-white">{title}</h2>
      {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
    </div>
  );

  const Field = ({
    label, value, onChange, options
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
                  <span>{item.label}</span>
                  {activePage === item.id && <ChevronRight className="ml-auto shrink-0" size={16} />}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto rounded-2xl border border-violet-400/20 bg-violet-500/10 p-4">
            <Crown className="mb-3 text-violet-300" size={23} />
            <h3 className="font-semibold">NOVA Pro</h3>
            <p className="mt-1 text-xs leading-5 text-slate-400">
              Unlock advanced creative tools and production features.
            </p>
            <button
              onClick={() => notify('Subscription options will be connected later.')}
              className="mt-4 w-full rounded-lg bg-violet-600 px-3 py-2 text-sm font-semibold"
            >
              Explore Pro
            </button>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#080b14]/95 px-4 py-4 backdrop-blur-xl md:px-8">
            <div>
              <div className="text-xs text-slate-500">NOVA AI / Creative Studio</div>
              <h1 className="mt-1 text-lg font-bold">{pageTitles[activePage]}</h1>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-emerald-400">
                <CheckCircle2 size={12} /> {autoSaveStatus}
              </div>
            </div>
            <button
              onClick={() => setShowNotifications(value => !value)}
              className="rounded-xl border border-white/10 p-2.5 text-slate-300 hover:bg-white/5"
            >
              <Bell size={18} />
            </button>
          </header>

          {showNotifications && (
            <div className="absolute right-5 top-20 z-30 w-72 rounded-2xl border border-white/10 bg-[#151a2b] p-4 shadow-xl">
              <div className="mb-2 font-semibold">Notifications</div>
              <p className="text-sm text-slate-400">You are all caught up.</p>
            </div>
          )}

          <div className="mx-auto max-w-7xl px-4 py-7 pb-28 md:px-8">
            {activePage === 'timeline' && <MusicTimeline />}
            {activePage === 'settings' && <MusicSettingsUpload />}

            {activePage === 'creation' && (
              <div className="space-y-8">
                {activeProjectId !== null && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-violet-400/20 bg-violet-500/10 p-4">
                    <div className="flex items-center gap-2 text-sm text-violet-200">
                      <FolderOpen size={17} />
                      Editing: {projects.find(project => project.id === activeProjectId)?.title || 'Music project'}
                    </div>
                    <button onClick={saveCurrentProject} className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold">
                      <Save className="mr-2 inline" size={15} /> Save changes
                    </button>
                  </div>
                )}

                <section className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-950 via-[#171735] to-[#101b31] p-6 md:p-10">
                  <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />
                  <div className="relative max-w-2xl">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-white/5 px-3 py-1.5 text-xs text-violet-200">
                      <Sparkles size={14} /> AI-powered music workspace
                    </div>
                    <h2 className="text-3xl font-bold leading-tight md:text-4xl">Create music without limits.</h2>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">
                      Describe the sound in your imagination and prepare your next music project.
                    </p>
                    <textarea
                      value={prompt}
                      onChange={event => setPrompt(event.target.value)}
                      placeholder="Describe the music you want to create..."
                      className="mt-7 min-h-32 w-full resize-y rounded-2xl border border-white/10 bg-black/25 p-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-violet-400"
                    />
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button onClick={generateMusic} className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold">
                        <WandSparkles className="mr-2 inline" size={17} /> Prepare music
                      </button>
                      <button onClick={saveCurrentProject} className="rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold">
                        <Save className="mr-2 inline" size={17} /> {activeProjectId ? 'Save project' : 'Save as project'}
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
                      <div>
                        <h3 className="font-semibold">Reference audio</h3>
                        <p className="text-xs text-slate-400">Add audio for your project reference.</p>
                      </div>
                    </div>
                    <input ref={musicInputRef} type="file" accept="audio/*" className="hidden" onChange={handleMusicUpload} />
                    <button onClick={() => musicInputRef.current?.click()} className="mt-5 w-full rounded-xl border border-dashed border-white/20 px-4 py-4 text-sm text-slate-300">
                      <Plus className="mr-2 inline" size={17} /> Upload audio
                    </button>
                    {uploadedFile && <p className="mt-3 break-all text-xs text-emerald-300">{uploadedFile}</p>}
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#101526] p-5">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-orange-500/15 p-3 text-orange-300"><Drum size={22} /></div>
                      <div>
                        <h3 className="font-semibold">Instrument Library</h3>
                        <p className="text-xs text-slate-400">Explore instruments and sound categories.</p>
                      </div>
                    </div>
                    <button onClick={() => selectPage('instruments')} className="mt-5 flex w-full items-center justify-between rounded-xl border border-white/10 px-4 py-4 text-sm">
                      Browse instruments <ArrowRight size={17} />
                    </button>
                  </div>
                </section>

                <section>
                  <SectionTitle title="Quick genre selection" subtitle="Choose a starting point for your next track." />
                  <div className="flex flex-wrap gap-2">
                    {genres.map(item => (
                      <button key={item} onClick={() => setGenre(item)} className={`rounded-full border px-4 py-2 text-sm ${
                        genre === item ? 'border-violet-400 bg-violet-500/20 text-violet-200' : 'border-white/10 text-slate-400'
                      }`}>{item}</button>
                    ))}
                  </div>
                </section>

                <section className="grid gap-4 md:grid-cols-3">
                  {[
                    { title: 'Songwriting Centre', description: 'Write lyrics and develop song ideas.', icon: PenLine, page: 'lyrics' as Page },
                    { title: 'Vocal Studio', description: 'Record or upload your vocal audio.', icon: Mic, page: 'vocals' as Page },
                    { title: 'Music Timeline', description: 'Arrange and edit your music project.', icon: Layers, page: 'timeline' as Page }
                  ].map(item => {
                    const Icon = item.icon;
                    return (
                      <button key={item.title} onClick={() => selectPage(item.page)} className="rounded-2xl border border-white/10 bg-[#101526] p-5 text-left hover:border-violet-400/40">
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
                <SectionTitle title="Instrument Library" subtitle="Explore sounds for your music arrangements." />
                <div className="mb-5 flex flex-col gap-3 md:flex-row">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 text-slate-500" size={18} />
                    <input value={instrumentSearch} onChange={event => setInstrumentSearch(event.target.value)} placeholder="Search instruments..." className="w-full rounded-xl border border-white/10 bg-[#101526] py-3 pl-10 pr-4 text-sm outline-none" />
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-400"><Filter size={17} /> {filteredInstruments.length} instruments</div>
                </div>
                <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
                  {instrumentCategories.map(category => (
                    <button key={category} onClick={() => setInstrumentCategory(category)} className={`shrink-0 rounded-full border px-4 py-2 text-xs ${
                      instrumentCategory === category ? 'border-violet-400 bg-violet-500/20 text-violet-200' : 'border-white/10 text-slate-400'
                    }`}>{category}</button>
                  ))}
                </div>
                {selectedInstrument && (
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-400/30 bg-violet-500/10 p-4">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{selectedInstrument.emoji}</span>
                      <div><div className="text-xs text-violet-300">Selected instrument</div><div className="font-semibold">{selectedInstrument.name}</div></div>
                    </div>
                    <button onClick={() => { setPrompt(value => `${value}${value ? ', ' : ''}${selectedInstrument.name}`); notify('Instrument added to your music brief.'); }} className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold">Add to music brief</button>
                  </div>
                )}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredInstruments.map(instrument => (
                    <button key={instrument.id} onClick={() => setSelectedInstrument(instrument)} className={`rounded-2xl border p-5 text-left ${
                      selectedInstrument?.id === instrument.id ? 'border-violet-400 bg-violet-500/10' : 'border-white/10 bg-[#101526]'
                    }`}>
                      <div className="mb-4 flex items-center justify-between">
                        <span className="text-4xl">{instrument.emoji}</span>
                        <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-400">{instrument.sound}</span>
                      </div>
                      <h3 className="font-semibold">{instrument.name}</h3>
                      <p className="mt-1 text-xs text-violet-300">{instrument.category}</p>
                      <p className="mt-3 text-sm text-slate-400">{instrument.description}</p>
                    </button>
                  ))}
                </div>
                <p className="mt-6 text-xs text-slate-500">Actual instrument playback requires an audio engine integration.</p>
              </div>
            )}

            {activePage === 'lyrics' && (
              <div>
                <SectionTitle title="Songwriting Centre" subtitle="Develop your song concept and organise your lyrics." />
                <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
                  <div className="space-y-4 rounded-2xl border border-white/10 bg-[#101526] p-5">
                    <label className="block">
                      <span className="mb-2 block text-sm text-slate-400">Song title</span>
                      <input value={songTitle} onChange={event => setSongTitle(event.target.value)} placeholder="Enter song title" className="w-full rounded-xl border border-white/10 bg-slate-900 p-3 text-sm" />
                    </label>
                    <label className="block">
                      <span className="mb-2 block text-sm text-slate-400">Language</span>
                      <select value={songLanguage} onChange={event => setSongLanguage(event.target.value)} className="w-full rounded-xl border border-white/10 bg-slate-900 p-3 text-sm">
                        <option>English</option><option>Luganda</option><option>Swahili</option><option>French</option><option>Other</option>
                      </select>
                    </label>
                    <label className="block">
                      <span className="mb-2 block text-sm text-slate-400">Song theme or message</span>
                      <textarea value={songTheme} onChange={event => setSongTheme(event.target.value)} placeholder="What is your song about?" className="min-h-20 w-full rounded-xl border border-white/10 bg-slate-900 p-3 text-sm" />
                    </label>
                    {[
                      { title: 'Verse 1', value: verse1, set: setVerse1 },
                      { title: 'Chorus', value: chorus, set: setChorus },
                      { title: 'Verse 2', value: verse2, set: setVerse2 },
                      { title: 'Bridge', value: bridge, set: setBridge }
                    ].map(section => (
                      <label key={section.title} className="block">
                        <span className="mb-2 block text-sm font-semibold text-slate-300">{section.title}</span>
                        <textarea value={section.value} onChange={event => section.set(event.target.value)} placeholder={`Write your ${section.title.toLowerCase()}...`} className="min-h-28 w-full rounded-xl border border-white/10 bg-slate-900 p-3 text-sm" />
                      </label>
                    ))}
                    <div className="flex flex-wrap gap-2">
                      <button onClick={copyLyrics} className="rounded-xl border border-white/10 px-4 py-3 text-sm"><Copy className="mr-2 inline" size={16} /> Copy lyrics</button>
                      <button onClick={saveLyrics} className="rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold"><Download className="mr-2 inline" size={16} /> Download lyrics</button>
                      <button onClick={saveCurrentProject} className="rounded-xl border border-violet-400/30 px-4 py-3 text-sm text-violet-200"><Save className="mr-2 inline" size={16} /> Save project</button>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#101526] p-5">
                    <Sparkles className="mb-3 text-violet-300" size={24} />
                    <h3 className="font-semibold">AI songwriting assistant</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">Connect an AI writing model to activate lyric suggestions.</p>
                    <button onClick={() => notify('Connect an AI writing API to activate lyric suggestions.')} className="mt-4 w-full rounded-xl border border-violet-400/30 bg-violet-500/10 px-4 py-3 text-sm text-violet-200"><WandSparkles className="mr-2 inline" size={16} /> Request lyric ideas</button>
                    <div className="mt-6 space-y-3 text-sm">
                      <div className="flex justify-between"><span className="text-slate-400">Title</span>{songTitle || 'Untitled'}</div>
                      <div className="flex justify-between"><span className="text-slate-400">Language</span>{songLanguage}</div>
                      <div className="flex justify-between gap-3"><span className="text-slate-400">Theme</span><span className="max-w-36 truncate">{songTheme || 'Not set'}</span></div>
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
                    <h3 className="font-semibold">Recording workspace</h3>
                    <p className="mt-1 text-xs text-slate-400">Use your microphone or upload an audio file.</p>
                    <div className="mt-6 flex min-h-48 items-center justify-center rounded-2xl border border-white/10 bg-[#080d19]">
                      <div className="text-center">
                        <AudioWaveform className="mx-auto mb-4 text-violet-300" size={42} />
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
                        <div className="flex items-center gap-2 text-sm"><FileText size={17} className="text-violet-300" /><span className="break-all">{vocalFileName}</span></div>
                        {audioUrl && <audio src={audioUrl} controls className="mt-3 w-full" />}
                        {audioUrl && (
                          <a
                            href={audioUrl}
                            download={vocalFileName || 'nova-vocal-recording.webm'}
                            className="mt-3 inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-500"
                          >
                            <Download size={16} /> Download Audio
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="space-y-4 rounded-2xl border border-white/10 bg-[#101526] p-5">
                    <h3 className="font-semibold">Vocal configuration</h3>
                    <div className="space-y-4">
                      <Field label="Voice type" value={voiceType} onChange={setVoiceType} options={['Natural', 'Soft', 'Powerful', 'Airy', 'Deep']} />
                      <Field label="Vocal style" value={vocalStyle} onChange={setVocalStyle} options={['Melodic', 'Rap', 'Singing', 'Spoken word', 'Choir']} />
                      <Field label="Effect preset" value={vocalEffect} onChange={setVocalEffect} options={['Studio Clean', 'Warm', 'Room Reverb', 'Wide Vocal', 'Vintage']} />
                    </div>
                    <button onClick={() => notify('Vocal settings are automatically saved on this device.')} className="w-full rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold"><Save className="mr-2 inline" size={16} /> Save vocal settings</button>
                  </div>
                </div>
              </div>
            )}

            {activePage === 'creations' && (
              <div>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-bold">Your Creations</h2>
                    <p className="mt-1 text-sm text-slate-400">Manage, open and organise your saved music projects.</p>
                  </div>
                  <button onClick={() => { setActiveProjectId(null); restoreSnapshot(); selectPage('creation'); }} className="rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold">
                    <Plus className="mr-2 inline" size={16} /> New project
                  </button>
                </div>

                <div className="relative mb-6 max-w-lg">
                  <Search className="absolute left-3 top-3 text-slate-500" size={18} />
                  <input value={projectSearch} onChange={event => setProjectSearch(event.target.value)} placeholder="Search your projects..." className="w-full rounded-xl border border-white/10 bg-[#101526] py-3 pl-10 pr-4 text-sm" />
                </div>

                <div className="mb-4 text-xs text-slate-500">
                  {projects.length} saved {projects.length === 1 ? 'project' : 'projects'}
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredProjects.map(project => (
                    <div key={project.id} className={`rounded-2xl border bg-[#101526] p-5 ${
                      activeProjectId === project.id ? 'border-violet-400/60' : 'border-white/10'
                    }`}>
                      <div className="mb-5 flex h-32 items-center justify-center rounded-xl bg-gradient-to-br from-violet-900/60 to-slate-900 text-5xl">
                        {project.emoji}
                      </div>

                      {renameProjectId === project.id ? (
                        <div className="mb-3 space-y-2">
                          <input autoFocus value={renameValue} onChange={event => setRenameValue(event.target.value)} onKeyDown={event => { if (event.key === 'Enter') confirmRename(); if (event.key === 'Escape') setRenameProjectId(null); }} className="w-full rounded-lg border border-violet-400/40 bg-slate-900 p-2 text-sm outline-none" />
                          <div className="flex gap-2">
                            <button onClick={confirmRename} className="rounded-lg bg-violet-600 px-3 py-2 text-xs font-semibold">Save name</button>
                            <button onClick={() => setRenameProjectId(null)} className="rounded-lg border border-white/10 px-3 py-2 text-xs">Cancel</button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="break-words font-semibold">{project.title}</h3>
                            <p className="mt-1 text-xs text-slate-400">{project.genre} · {project.duration}</p>
                          </div>
                          {activeProjectId === project.id && <span className="shrink-0 rounded-full bg-violet-500/15 px-2 py-1 text-[10px] text-violet-300">Open</span>}
                        </div>
                      )}

                      <p className="mt-3 text-xs text-slate-500">{project.date}</p>

                      {deleteProjectId === project.id ? (
                        <div className="mt-4 rounded-xl border border-red-400/20 bg-red-500/10 p-3">
                          <p className="text-xs text-red-200">Delete this project permanently from this device?</p>
                          <div className="mt-3 flex gap-2">
                            <button onClick={confirmDeleteProject} className="rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold">Confirm delete</button>
                            <button onClick={() => setDeleteProjectId(null)} className="rounded-lg border border-white/10 px-3 py-2 text-xs">Cancel</button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <button onClick={() => openProject(project)} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold">
                            <FolderOpen size={16} /> Open project
                          </button>
                          <div className="mt-3 grid grid-cols-3 gap-2">
                            <button onClick={() => startRename(project)} title="Rename project" className="flex items-center justify-center gap-1 rounded-lg border border-white/10 px-2 py-2 text-xs text-slate-300 hover:bg-white/5">
                              <Pencil size={14} /> Rename
                            </button>
                            <button onClick={() => duplicateProject(project)} title="Duplicate project" className="flex items-center justify-center gap-1 rounded-lg border border-white/10 px-2 py-2 text-xs text-slate-300 hover:bg-white/5">
                              <Copy size={14} /> Copy
                            </button>
                            <button onClick={() => setDeleteProjectId(project.id)} title="Delete project" className="flex items-center justify-center gap-1 rounded-lg border border-white/10 px-2 py-2 text-xs text-red-300 hover:bg-red-500/10">
                              <Trash2 size={14} /> Delete
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>

                {filteredProjects.length === 0 && (
                  <p className="rounded-xl border border-white/10 p-8 text-center text-sm text-slate-400">No projects found.</p>
                )}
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
                    <button key={item.name} onClick={() => { setGenre(item.name); selectPage('creation'); }} className="rounded-2xl border border-white/10 bg-[#101526] p-5 text-left hover:border-violet-400/50">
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

          <nav className="fixed bottom-0 left-0 right-0 z-20 grid grid-cols-4 border-t border-white/10 bg-[#0c1020]/95 px-1 py-2 backdrop-blur-xl lg:hidden">
            {[
              { id: 'creation' as Page, label: 'Create', icon: Home },
              { id: 'timeline' as Page, label: 'Timeline', icon: Layers },
              { id: 'creations' as Page, label: 'Projects', icon: Heart },
              { id: 'settings' as Page, label: 'Settings', icon: Settings }
            ].map(item => {
              const Icon = item.icon;
              return (
                <button key={item.id} onClick={() => selectPage(item.id)} className={`flex flex-col items-center gap-1 py-1 text-[10px] ${
                  activePage === item.id ? 'text-violet-300' : 'text-slate-500'
                }`}>
                  <Icon size={19} /> {item.label}
                </button>
              );
            })}
          </nav>
        </main>
      </div>

      {notice && (
        <div className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-white/10 bg-[#20263a] px-5 py-3 text-center text-sm text-white shadow-2xl lg:bottom-6">
          <CheckCircle2 className="mr-2 inline text-emerald-400" size={17} />
          {notice}
        </div>
      )}
    </div>
  );
}
