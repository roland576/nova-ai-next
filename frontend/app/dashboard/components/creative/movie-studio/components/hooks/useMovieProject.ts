
'use client';

import { useState } from 'react';

import type {
  MovieProject,
  MovieSettings,
  MovieMedia,
  MovieTimelineScene,
  MovieProductionTask,
  CharacterAsset,
  SceneItem,
  MusicTrack,
  RenderJob,
} from '../types/movie';

export interface MovieStudioProject extends MovieProject {
  timeline: MovieTimelineScene[];
  productionTasks: MovieProductionTask[];
  currentStep: number;
}

const createDefaultProject = (): MovieStudioProject => ({
  id: 'new-movie-project',
  title: '',
  prompt: '',
  category: '',
  aspectRatio: '16:9',
  duration: 60,
  quality: '1080p HD',

  characters: [],
  scenes: [],
  music: [],
  media: [],

  exportSettings: {
    format: 'MP4',
    resolution: '1080p',
    aspectRatio: '16:9',
    frameRate: '30 FPS',
    includeSubtitles: false,
  },

  renderJob: null,

  timeline: [],
  productionTasks: [
    {
      id: 'story',
      title: 'Story and idea',
      description: 'Prepare the movie storyline.',
      completed: false,
    },
    {
      id: 'characters',
      title: 'Characters',
      description: 'Confirm selected characters.',
      completed: false,
    },
    {
      id: 'scenes',
      title: 'Scenes and environments',
      description: 'Prepare the movie scenes.',
      completed: false,
    },
    {
      id: 'music',
      title: 'Music and sound',
      description: 'Select music and sound.',
      completed: false,
    },
    {
      id: 'media',
      title: 'Uploaded media',
      description: 'Review uploaded project files.',
      completed: false,
    },
    {
      id: 'settings',
      title: 'Movie settings',
      description: 'Confirm production settings.',
      completed: false,
    },
  ],

  currentStep: 1,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
});

export default function useMovieProject() {
  const [project, setProject] = useState<MovieStudioProject>(
    createDefaultProject
  );

  const updateProject = (
    updates: Partial<MovieStudioProject>
  ) => {
    setProject((previous) => ({
      ...previous,
      ...updates,
      updatedAt: new Date().toISOString(),
    }));
  };

  const updateSettings = (settings: MovieSettings) => {
    updateProject({
      aspectRatio: settings.aspectRatio,
      duration: settings.duration,
      quality: settings.quality,
    });
  };

  const updateTimeline = (timeline: MovieTimelineScene[]) => {
    updateProject({ timeline });
  };

  const updateMediaFiles = (media: MovieMedia[]) => {
    updateProject({ media });
  };

  const updateCharacters = (characters: CharacterAsset[]) => {
    updateProject({ characters });
  };

  const updateScenes = (scenes: SceneItem[]) => {
    updateProject({ scenes });
  };

  const updateMusic = (music: MusicTrack[]) => {
    updateProject({ music });
  };

  const updateProductionTasks = (
    productionTasks: MovieProductionTask[]
  ) => {
    updateProject({ productionTasks });
  };

  const updateRenderJob = (renderJob: RenderJob | null) => {
    updateProject({ renderJob });
  };

  const resetProject = () => {
    setProject(createDefaultProject());
  };

  return {
    project,
    setProject,
    updateProject,
    updateSettings,
    updateTimeline,
    updateMediaFiles,
    updateCharacters,
    updateScenes,
    updateMusic,
    updateProductionTasks,
    updateRenderJob,
    resetProject,
  };
}
