
'use client';

import React, { useRef, useState } from 'react';

const steps = [
  'Movie Idea',
  'Category',
  'Characters',
  'Scenes',
  'Music & Sound',
  'Settings',
  'Upload Files',
  'Production',
  'Preview & Export',
];

const categories = [
  'Action',
  'Adventure',
  'Animation / Cartoon',
  'Comedy',
  'Documentary',
  'Drama',
  'Fantasy',
  'Horror',
  'Romance',
  'Science Fiction',
  'Advertisement',
  'Custom',
];

const durations = [
  '30 seconds',
  '1 minute',
  '5 minutes',
  '15 minutes',
  '30 minutes',
  '1 hour',
  'Custom',
];

const styles = [
  'Cinematic',
  'Realistic',
  '3D Animation',
  '2D Animation',
  'Anime',
  'Documentary',
  'Comic Style',
];

export default function MovieStudio() {
  const [step, setStep] = useState(0);
  const [movieTitle, setMovieTitle] = useState('');
  const [idea, setIdea] = useState('');
  const [category, setCategory] = useState('');
  const [characters, setCharacters] = useState<string[]>([]);
  const [scenes, setScenes] = useState<string[]>([]);
  const [music, setMusic] = useState('');
  const [duration, setDuration] = useState('5 minutes');
  const [visualStyle, setVisualStyle] = useState('Cinematic');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [language, setLanguage] = useState('English');
  const [files, setFiles] = useState<File[]>([]);
  const [notice, setNotice] = useState('');
  const fileInput = useRef<HTMLInputElement>(null);

  const toggleSelection = (
    value: string,
    selected: string[],
    update: (values: string[]) => void
  ) => {
    update(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value]
    );
  };

  const nextStep = () => {
    setStep((current) => Math.min(current + 1, steps.length - 1));
  };

  const previousStep = () => {
    setStep((current) => Math.max(current - 1, 0));
  };

  const saveDraft = () => {
    setNotice('Your project details are ready to be connected to draft storage.');
  };

  const selectFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files || []);
    setFiles((current) => [...current, ...selectedFiles]);
    event.target.value = '';
  };

  const removeFile = (index: number) => {
    setFiles((current) => current.filter((_, i) => i !== index));
  };

  const cardClass = (active: boolean) =>
    `rounded-xl border p-3 text-left transition ${
      active
        ? 'border-cyan-400 bg-cyan-400/10 text-cyan-200'
        : 'border-slate-700 bg-slate-900/70 text-slate-200 hover:border-slate-500'
    }`;

  const renderChoices = (
    items: string[],
    selected: string[],
    update: (values: string[]) => void
  ) => (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {items.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => toggleSelection(item, selected, update)}
          className={cardClass(selected.includes(item))}
        >
          <span className="text-sm font-medium">{item}</span>
          <span className="mt-1 block text-xs text-slate-400">
            {selected.includes(item) ? 'Selected' : 'Choose'}
          </span>
        </button>
      ))}
    </div>
  );

  return (
    <main className="min-h-screen bg-[#080f1c] px-4 py-5 text-white sm:px-6">
      <div className="mx-auto max-w-6xl">

        {/* HEADER */}
        <header className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={() => window.history.back()}
              className="mb-3 text-sm text-slate-400 hover:text-white"
            >
              ← Back to Creative Studios
            </button>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              <span className="text-cyan-400">NOVA</span> Movie Studio
            </h1>

            <p className="mt-1 text-sm text-slate-400">
              Plan, create and direct your own AI movie.
            </p>
          </div>

          <button
            type="button"
            onClick={saveDraft}
            className="rounded-xl border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
          >
            Save Draft
          </button>
        </header>

        {/* PROGRESS */}
        <section className="mb-7 rounded-2xl border border-slate-800 bg-[#101a2a] p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="text-sm font-semibold">Movie creation progress</span>
            <span className="text-sm text-cyan-300">
              {step + 1} of {steps.length}
            </span>
          </div>

          <div className="mb-4 h-2 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-cyan-400 transition-all"
              style={{ width: `${((step + 1) / steps.length) * 100}%` }}
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {steps.map((item, index) => (
              <button
                key={item}
                type="button"
                onClick={() => setStep(index)}
                className={`shrink-0 rounded-lg px-3 py-2 text-xs ${
                  step === index
                    ? 'bg-cyan-400 text-slate-950'
                    : index < step
                    ? 'bg-cyan-950 text-cyan-300'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {index + 1}. {item}
              </button>
            ))}
          </div>
        </section>

        {/* WORKSPACE */}
        <div className="grid gap-5 lg:grid-cols-[1.4fr_0.8fr]">

          <section className="rounded-2xl border border-slate-800 bg-[#101a2a] p-5 sm:p-6">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Step {step + 1}
              </p>
              <h2 className="mt-2 text-xl font-bold">{steps[step]}</h2>
              <p className="mt-1 text-sm text-slate-400">
                Complete this step to build your movie project.
              </p>
            </div>

            {step === 0 && (
              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Movie title
                  </label>
                  <input
                    value={movieTitle}
                    onChange={(e) => setMovieTitle(e.target.value)}
                    placeholder="Give your movie a title"
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3 outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Describe your movie idea
                  </label>
                  <textarea
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    placeholder="Describe the story, characters, events and the kind of movie you want to create..."
                    rows={7}
                    className="w-full resize-y rounded-xl border border-slate-700 bg-slate-900 p-3 outline-none focus:border-cyan-400"
                  />
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-3">
                <p className="text-sm text-slate-400">
                  Select the category that best describes your movie.
                </p>
                {renderChoices(
                  categories,
                  category ? [category] : [],
                  (values) => setCategory(values[values.length - 1] || '')
                )}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <p className="text-sm text-slate-400">
                  Select character types for your movie. Character templates
                  and customisation will be added in the character library.
                </p>
                {renderChoices(
                  ['Main Character', 'Supporting Character', 'Villain', 'Hero', 'Narrator', 'Custom Character'],
                  characters,
                  setCharacters
                )}
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <p className="text-sm text-slate-400">
                  Choose the environments you want to use. Detailed scene
                  templates will be added in the scene library.
                </p>
                {renderChoices(
                  ['School', 'Home', 'City', 'Village', 'Office', 'Forest', 'Beach', 'Mountains', 'Historical', 'Fantasy World', 'Space'],
                  scenes,
                  setScenes
                )}
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <p className="text-sm text-slate-400">
                  Choose the sound direction for your movie.
                </p>
                {renderChoices(
                  ['Cinematic Music', 'Adventure Music', 'Emotional Music', 'Suspense Music', 'Comedy Music', 'No Background Music', 'Original AI Music', 'Licensed Music'],
                  music ? [music] : [],
                  (values) => setMusic(values[values.length - 1] || '')
                )}
                <p className="text-xs text-slate-500">
                  Music availability and usage rights will be checked when
                  audio services are connected.
                </p>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Movie duration
                  </label>
                  <select
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3"
                  >
                    {durations.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Visual style
                  </label>
                  <select
                    value={visualStyle}
                    onChange={(e) => setVisualStyle(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3"
                  >
                    {styles.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Aspect ratio
                  </label>
                  <select
                    value={aspectRatio}
                    onChange={(e) => setAspectRatio(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3"
                  >
                    {['16:9', '9:16', '1:1', '4:3'].map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Movie language
                  </label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3"
                  >
                    {['English', 'Luganda', 'Swahili', 'French', 'Arabic', 'Spanish', 'Other'].map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {step === 6 && (
              <div className="space-y-4">
                <p className="text-sm text-slate-400">
                  Add your own images, videos, audio, scripts and other
                  permitted production assets.
                </p>

                <input
                  ref={fileInput}
                  type="file"
                  multiple
                  accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.txt"
                  onChange={selectFiles}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => fileInput.current?.click()}
                  className="w-full rounded-xl border border-dashed border-cyan-500 bg-cyan-950/20 p-8 text-center hover:bg-cyan-950/40"
                >
                  <span className="block text-3xl text-cyan-400">＋</span>
                  <span className="mt-2 block font-semibold">Upload your files</span>
                  <span className="mt-1 block text-xs text-slate-400">
                    Images, videos, audio and documents
                  </span>
                </button>

                <div className="space-y-2">
                  {files.map((file, index) => (
                    <div
                      key={`${file.name}-${index}`}
                      className="flex items-center justify-between gap-3 rounded-lg bg-slate-900 p-3"
                    >
                      <span className="truncate text-sm">{file.name}</span>
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="shrink-0 text-sm text-red-400"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 7 && (
              <div className="space-y-4">
                <p className="text-sm text-slate-400">
                  Review your creative choices before production.
                </p>

                <div className="space-y-3 rounded-xl bg-slate-900 p-4 text-sm">
                  <p><span className="text-slate-400">Title:</span> {movieTitle || 'Not set'}</p>
                  <p><span className="text-slate-400">Category:</span> {category || 'Not selected'}</p>
                  <p><span className="text-slate-400">Characters:</span> {characters.join(', ') || 'Not selected'}</p>
                  <p><span className="text-slate-400">Scenes:</span> {scenes.join(', ') || 'Not selected'}</p>
                  <p><span className="text-slate-400">Music:</span> {music || 'Not selected'}</p>
                  <p><span className="text-slate-400">Duration:</span> {duration}</p>
                  <p><span className="text-slate-400">Style:</span> {visualStyle}</p>
                  <p><span className="text-slate-400">Files:</span> {files.length} selected</p>
                </div>

                <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 text-sm text-amber-200">
                  AI production will become available after the movie
                  generation and rendering services are connected.
                </div>

                <button
                  type="button"
                  onClick={() => setNotice('Your production plan is prepared. AI generation is not connected yet.')}
                  className="w-full rounded-xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950 hover:bg-cyan-300"
                >
                  Prepare Production Plan
                </button>
              </div>
            )}

            {step === 8 && (
              <div className="space-y-4">
                <div className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-950 p-5 text-center">
                  <div>
                    <div className="mb-3 text-4xl text-cyan-400">▶</div>
                    <p className="font-semibold">Your movie preview will appear here</p>
                    <p className="mt-2 text-xs text-slate-500">
                      No movie has been generated yet.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setNotice('Movie rendering will be enabled after the video generation service is connected.')}
                  className="w-full rounded-xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950"
                >
                  Generate & Render Movie
                </button>
              </div>
            )}

            {notice && (
              <div className="mt-5 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-3 text-sm text-cyan-200">
                {notice}
                <button
                  type="button"
                  onClick={() => setNotice('')}
                  className="ml-3 underline"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* NAVIGATION */}
            <div className="mt-8 flex justify-between gap-3 border-t border-slate-800 pt-5">
              <button
                type="button"
                onClick={previousStep}
                disabled={step === 0}
                className="rounded-xl border border-slate-700 px-5 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-30"
              >
                ← Back
              </button>

              <button
                type="button"
                onClick={nextStep}
                disabled={step === steps.length - 1}
                className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 disabled:cursor-not-allowed disabled:opacity-30"
              >
                Continue →
              </button>
            </div>
          </section>

          {/* MOVIE PROJECT SUMMARY */}
          <aside className="h-fit rounded-2xl border border-slate-800 bg-[#101a2a] p-5">
            <h3 className="font-semibold">Your Movie Project</h3>
            <p className="mt-1 text-xs text-slate-400">
              Your selections are collected as you move through the steps.
            </p>

            <div className="mt-5 space-y-4 text-sm">
              <div>
                <p className="text-xs text-slate-500">MOVIE TITLE</p>
                <p className="mt-1">{movieTitle || 'Untitled movie'}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">CATEGORY</p>
                <p className="mt-1">{category || 'Not selected'}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">DURATION</p>
                <p className="mt-1">{duration}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">VISUAL STYLE</p>
                <p className="mt-1">{visualStyle}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">ASPECT RATIO</p>
                <p className="mt-1">{aspectRatio}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">UPLOADED FILES</p>
                <p className="mt-1">{files.length} files</p>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-slate-700 bg-slate-900 p-4">
              <p className="text-sm font-semibold text-cyan-300">NOVA Director</p>
              <p className="mt-2 text-xs leading-5 text-slate-400">
                Build your movie step by step. You can return to earlier steps
                and change your choices before production.
              </p>
            </div>
          </aside>

        </div>
      </div>
    </main>
  );
}
