
'use client';

import { useState } from 'react';

import type { MovieSettingsData } from '../components/MovieSettings';
import type { MovieMediaFile } from '../components/MediaUploads';
import type { MovieTimelineScene } from '../components/MovieTimeline';
import type { ProductionTask } from '../components/MovieProduction';

export interface MovieProject {
  movieTitle: string;
  idea: string;
  category: string;
  selectedCharacters: string[];
  selectedScenes: string[];
  selectedMusic: string[];
  settings: MovieSettingsData;
  mediaFiles: MovieMediaFile[];
  timelineScenes: MovieTimelineScene[];
  productionTasks: ProductionTask[];
  currentStep: number;
}

const createDefaultProject = (): MovieProject => ({
  movieTitle: '',
  idea: '',
  category: '',
  selectedCharacters: [],
  selectedScenes: [],
  selectedMusic: [],

  settings: {
    duration: '5 minutes',
    sceneCount: '8',
    aspectRatio: '16:9',
    resolution: '1080p',
    visualStyle: 'Cinematic',
    language: 'English',
    subtitles: false,
    frameRate: '30 FPS',
    platform: 'YouTube',
  },

  mediaFiles: [],
  timelineScenes: [],

  productionTasks: [
    {
      id: 'script',
      title: 'Story and script',
      description: 'Prepare the movie storyline and script.',
      completed: false,
    },
    {
      id: 'characters',
      title: 'Characters',
      description: 'Confirm the selected characters.',
      completed: false,
    },
    {
      id: 'scenes',
      title: 'Scenes and backgrounds',
      description: 'Prepare the movie environments.',
      completed: false,
    },
    {
      id: 'music',
      title: 'Music and sound',
      description: 'Confirm music and voiceovers.',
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
});

export default function useMovieProject() {
  const [project, setProject] = useState<MovieProject>(
    createDefaultProject
  );

  const updateProject = (updates: Partial<MovieProject>) => {
    setProject((previous) => ({
      ...previous,
      ...updates,
    }));
  };

  const updateSettings = (settings: MovieSettingsData) => {
    updateProject({ settings });
  };

  const updateTimeline = (timelineScenes: MovieTimelineScene[]) => {
    updateProject({ timelineScenes });
  };

  const updateMediaFiles = (mediaFiles: MovieMediaFile[]) => {
    updateProject({ mediaFiles });
  };

  const updateProductionTasks = (
    productionTasks: ProductionTask[]
  ) => {
    updateProject({ productionTasks });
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
    updateProductionTasks,
    resetProject,
  };
}
