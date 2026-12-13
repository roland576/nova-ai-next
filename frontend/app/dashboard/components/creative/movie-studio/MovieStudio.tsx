
'use client';

import React, { useState } from 'react';

import { useMovieProject } from './hooks/useMovieProject';

import MovieProgress from './components/MovieProgress';
import MovieIdea from './components/MovieIdea';
import CategorySelector from './components/CategorySelector';
import CharacterLibrary from './components/CharacterLibrary';
import SceneLibrary from './components/SceneLibrary';
import MusicLibrary from './components/MusicLibrary';
import MovieSettings from './components/MovieSettings';
import MediaUploads from './components/MediaUploads';
import MovieTimeline from './components/MovieTimeline';
import MovieProduction from './components/MovieProduction';
import MoviePreview from './components/MoviePreview';

import type {
  MovieSettings as MovieSettingsType,
  MovieProductionStatus,
} from './types/movie';

const steps = [
  'Movie Idea',
  'Category',
  'Characters',
  'Scenes',
  'Music & Sound',
  'Settings',
  'Upload Files',
  'Production & Editing',
  'Preview & Export',
];

export default function MovieStudio() {
  const {
    project,
    updateProject,
    updateSettings,
    updateTimeline,
    updateMediaFiles,
    updateCharacters,
    updateScenes,
    updateMusic,
    updateProductionTasks,
  } = useMovieProject();

  const [step, setStep] = useState(
    Math.max(0, Math.min(project.currentStep - 1, steps.length - 1))
  );

  const [notice, setNotice] = useState('');

  const goToStep = (nextStep: number) => {
    const safeStep = Math.max(
      0,
      Math.min(nextStep, steps.length - 1)
    );

    setStep(safeStep);
    updateProject({ currentStep: safeStep + 1 });
    setNotice('');
  };

  const nextStep = () => {
    goToStep(step + 1);
  };

  const previousStep = () => {
    goToStep(step - 1);
  };

  const saveDraft = () => {
    setNotice(
      'Your project selections are held in the current studio session. Permanent draft storage will be available after the storage backend is connected.'
    );
  };

  const settings: MovieSettingsType = {
    aspectRatio: project.aspectRatio,
    duration: project.duration,
    quality: project.quality,
  };

  const renderStatus: MovieProductionStatus = (() => {
    const status = project.renderJob?.status;

    if (status === 'preparing') return 'preparing';
    if (status === 'rendering') return 'generating';
    if (status === 'completed') return 'completed';
    if (status === 'error') return 'error';

    return 'not-started';
  })();

  const previewStatus =
    project.renderJob?.status === 'completed'
      ? 'ready'
      : project.renderJob?.status === 'error'
        ? 'error'
        : project.renderJob?.status === 'preparing' ||
            project.renderJob?.status === 'rendering'
          ? 'generating'
          : 'empty';

  const prepareProduction = () => {
    setNotice(
      'Your production plan is ready. Connect a supported AI video-generation and rendering service to create the actual movie.'
    );
  };

  const cancelProduction = () => {
    setNotice(
      'There is no active rendering job to cancel. Production services are not connected yet.'
    );
  };

  const exportMovie = (format: 'MP4' | 'MOV' | 'WEBM') => {
    updateProject({
      exportSettings: {
        ...project.exportSettings,
        format,
      },
    });

    setNotice(
      `Export format set to ${format}. Actual movie export requires a connected rendering service.`
    );
  };

  // The preview is a separate full-screen workspace.
  if (step === 8) {
    return (
      <MoviePreview
        videoUrl={project.renderJob?.videoUrl}
        status={previewStatus}
        progress={project.renderJob?.progress ?? 0}
        errorMessage={project.renderJob?.error}
        movieTitle={project.title || 'Untitled Movie'}
        scenes={project.scenes.map((scene) => ({
          id: scene.id,
          title: scene.title,
          duration: scene.duration,
        }))}
        onBack={() => goToStep(7)}
        onRetry={prepareProduction}
        onExport={exportMovie}
      />
    );
  }

  return (
    <main className="min-h-screen bg-[#080e1b] px-4 py-5 text-white sm:px-6">
      <div className="mx-auto max-w-7xl">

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
              Plan, direct and prepare your movie project.
            </p>
          </div>

          <button
            type="button"
            onClick={saveDraft}
            className="rounded-xl border border-white/10 px-4 py-2 text-sm transition hover:bg-white/5"
          >
            Save Draft
          </button>
        </header>

        {/* PROGRESS TRACKER */}
        <div className="mb-7">
          <MovieProgress
            currentStep={step}
            steps={steps}
            onStepChange={goToStep}
          />
        </div>

        {/* MAIN WORKSPACE */}
        <div className="grid items-start gap-5 lg:grid-cols-[1fr_320px]">

          <section className="min-w-0 space-y-5">

            {/* STEP 1: MOVIE IDEA */}
            {step === 0 && (
              <MovieIdea
                title={project.title}
                prompt={project.prompt}
                onTitleChange={(title) =>
                  updateProject({ title })
                }
                onPromptChange={(prompt) =>
                  updateProject({ prompt })
                }
              />
            )}

            {/* STEP 2: CATEGORY */}
            {step === 1 && (
              <CategorySelector
                selectedCategory={project.category}
                onCategoryChange={(category) =>
                  updateProject({ category })
                }
              />
            )}

            {/* STEP 3: CHARACTERS */}
            {step === 2 && (
              <CharacterLibrary
                selectedCharacters={project.characters}
                onCharactersChange={updateCharacters}
              />
            )}

            {/* STEP 4: SCENES */}
            {step === 3 && (
              <SceneLibrary
                selectedScenes={project.scenes}
                onScenesChange={updateScenes}
              />
            )}

            {/* STEP 5: MUSIC */}
            {step === 4 && (
              <MusicLibrary
                selectedMusic={project.music}
                onMusicChange={updateMusic}
              />
            )}

            {/* STEP 6: MOVIE SETTINGS */}
            {step === 5 && (
              <MovieSettings
                settings={settings}
                onSettingsChange={updateSettings}
              />
            )}

            {/* STEP 7: MEDIA UPLOADS */}
            {step === 6 && (
              <MediaUploads
                files={project.media}
                onFilesChange={updateMediaFiles}
              />
            )}

            {/* STEP 8: PRODUCTION AND EDITING */}
            {step === 7 && (
              <div className="space-y-5">
                <MovieProduction
                  movieTitle={project.title}
                  tasks={project.productionTasks}
                  onTasksChange={updateProductionTasks}
                  status={renderStatus}
                  progress={project.renderJob?.progress ?? 0}
                  onStartProduction={prepareProduction}
                  onCancelProduction={cancelProduction}
                  errorMessage={project.renderJob?.error}
                />

                <MovieTimeline
                  scenes={project.timeline}
                  onScenesChange={updateTimeline}
                />

                <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
                  <h3 className="font-semibold text-cyan-300">
                    Production readiness
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Your selected characters, environments, music,
                    settings and uploaded media are collected in
                    this project. Actual AI generation and video
                    rendering require connected production services.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={prepareProduction}
                  className="w-full rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  Prepare Production Plan
                </button>
              </div>
            )}

            {/* NOTICES */}
            {notice && (
              <div
                role="status"
                className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4 text-sm text-cyan-200"
              >
                <div className="flex items-start justify-between gap-3">
                  <p>{notice}</p>

                  <button
                    type="button"
                    onClick={() => setNotice('')}
                    className="shrink-0 underline"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}

            {/* STEP NAVIGATION */}
            <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={previousStep}
                disabled={step === 0}
                className="rounded-xl border border-white/10 px-5 py-3 text-sm transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
              >
                ← Back
              </button>

              <button
                type="button"
                onClick={nextStep}
                className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                {step === 7 ? 'Open Movie Preview →' : 'Continue →'}
              </button>
            </div>
          </section>

          {/* PROJECT SUMMARY */}
          <aside className="h-fit rounded-2xl border border-white/10 bg-[#101a2b] p-5">
            <h2 className="font-semibold">Your Movie Project</h2>

            <p className="mt-1 text-xs text-slate-400">
              Your selections update as you work through the studio.
            </p>

            <div className="mt-5 space-y-4 text-sm">

              <div>
                <p className="text-xs text-slate-500">MOVIE TITLE</p>
                <p className="mt-1 break-words">
                  {project.title || 'Untitled movie'}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">CATEGORY</p>
                <p className="mt-1">
                  {project.category || 'Not selected'}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">CHARACTERS</p>
                <p className="mt-1">
                  {project.characters.length} selected
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">SCENES</p>
                <p className="mt-1">
                  {project.scenes.length} selected
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">MUSIC TRACKS</p>
                <p className="mt-1">
                  {project.music.length} selected
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">DURATION</p>
                <p className="mt-1">
                  {project.duration >= 60
                    ? `${Math.floor(project.duration / 60)} min ${
                        project.duration % 60
                          ? `${project.duration % 60} sec`
                          : ''
                      }`
                    : `${project.duration} sec`}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">ASPECT RATIO</p>
                <p className="mt-1">{project.aspectRatio}</p>
              </div>

              <div>
                <p className="text-xs text-slate-500">UPLOADED MEDIA</p>
                <p className="mt-1">
                  {project.media.length} files
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
              <p className="font-semibold text-cyan-300">
                NOVA Director
              </p>

              <p className="mt-2 text-xs leading-5 text-slate-400">
                Build your movie step by step. Revisit earlier
                stages to update your choices before production.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
