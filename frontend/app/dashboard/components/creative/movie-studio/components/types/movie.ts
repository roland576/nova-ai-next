
export type MovieCategory =
  | 'Advertisement'
  | 'Film'
  | 'Documentary'
  | 'Social Media'
  | 'Promotional';

export type AspectRatio = '16:9' | '9:16' | '1:1' | '4:3';

export type VideoQuality = '720p Draft' | '1080p HD' | '4K Cinema';

export type RenderStatus =
  | 'idle'
  | 'preparing'
  | 'rendering'
  | 'completed'
  | 'error';

export interface CharacterAsset {
  id: string;
  name: string;
  role: string;
  description?: string;
  appearance?: string;
  clothing?: string;
  voice?: string;
  thumbnail?: string;
}

export interface SceneItem {
  id: string;
  title: string;
  name?: string;
  description: string;
  location?: string;
  duration: number;
  transition?: string;
  thumbnail?: string;
}

export interface MusicTrack {
  id: string;
  title: string;
  category: string;
  description?: string;
  license?: string;
  canUseCommercially?: boolean;
  previewUrl?: string;
}

export interface ExportSettings {
  format: 'MP4' | 'MOV' | 'WEBM';
  resolution: string;
  aspectRatio: AspectRatio;
  frameRate: string;
  includeSubtitles: boolean;
}

export interface MovieSettings {
  aspectRatio: AspectRatio;
  duration: number;
  quality: VideoQuality;
}

export interface TemplatePreset {
  id: string;
  name: string;
  category: MovieCategory;
  description: string;
  defaultPrompt: string;
  aspectRatio: AspectRatio;
  duration: number;
  visualStyle: string;
  thumbnail?: string;
}

export interface RenderJob {
  id: string;
  status: RenderStatus;
  progress: number;
  message: string;
  createdAt: string;
  videoUrl?: string;
  error?: string;
}

export interface MovieMedia {
  id: string;
  name: string;
  category: string;
  fileType: string;
  fileSize: number;
  url?: string;
}

export interface MovieProject {
  id: string;
  title: string;
  prompt: string;
  category: MovieCategory | '';
  aspectRatio: AspectRatio;
  duration: number;
  quality: VideoQuality;
  characters: CharacterAsset[];
  scenes: SceneItem[];
  music: MusicTrack[];
  media: MovieMedia[];
  exportSettings: ExportSettings;
  renderJob: RenderJob | null;
  createdAt: string;
  updatedAt: string;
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

export interface MovieTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  thumbnail?: string;
  isCustom?: boolean;
}

export interface MovieExportOptions extends ExportSettings {}
