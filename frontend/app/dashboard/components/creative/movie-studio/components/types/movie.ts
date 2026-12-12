
export type MovieCategory =
  | 'Action'
  | 'Horror'
  | 'Comedy'
  | 'Cartoon'
  | 'Sci-Fi'
  | 'Adventure'
  | 'Drama'
  | 'Romance'
  | 'Documentary'
  | 'Fantasy'
  | 'Advertisement'
  | 'Custom';

export interface MovieCharacter {
  id: string;
  name: string;
  role: string;
  description?: string;
  appearance?: string;
  clothing?: string;
  voice?: string;
}

export interface MovieScene {
  id: string;
  name: string;
  category: string;
  description?: string;
  location?: string;
  timeOfDay?: string;
  weather?: string;
}

export interface MovieMusic {
  id: string;
  title: string;
  category: string;
  description?: string;
  license?: string;
  canUseCommercially?: boolean;
}

export interface MovieSettings {
  duration: string;
  sceneCount: string;
  aspectRatio: string;
  resolution: string;
  visualStyle: string;
  language: string;
  subtitles: boolean;
  frameRate: string;
  platform: string;
}

export interface MovieMedia {
  id: string;
  name: string;
  category: string;
  fileType: string;
  fileSize: number;
  url?: string;
}

export interface MovieTimelineScene {
  id: string;
  title: string;
  duration: number;
  transition: string;
}

export interface MovieProductionTask {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}

export type MovieProductionStatus =
  | 'not-started'
  | 'preparing'
  | 'generating'
  | 'completed'
  | 'error';

export interface MovieProject {
  id: string;
  title: string;
  idea: string;
  category: MovieCategory | '';
  characters: MovieCharacter[];
  scenes: MovieScene[];
  music: MovieMusic[];
  settings: MovieSettings;
  media: MovieMedia[];
  timeline: MovieTimelineScene[];
  productionTasks: MovieProductionTask[];
  productionStatus: MovieProductionStatus;
  productionProgress: number;
  currentStep: number;
  createdAt: string;
  updatedAt: string;
}

export interface MovieTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  thumbnail?: string;
  isCustom?: boolean;
}

export interface MovieExportOptions {
  format: 'MP4' | 'MOV' | 'WEBM';
  resolution: string;
  aspectRatio: string;
  frameRate: string;
  includeSubtitles: boolean;
}
