
export interface MusicTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  mood: string;
  duration: string;
  licenseType: string;
  canUseCommercially: boolean;
}

export interface SoundEffectTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
}

export interface VoiceoverTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  tone: string;
}

export const musicTemplates: MusicTemplate[] = [
  {
    id: 'epic-orchestra',
    name: 'Epic Orchestra',
    category: 'Cinematic',
    description: 'A dramatic orchestral-style soundtrack.',
    mood: 'Powerful',
    duration: 'Flexible',
    licenseType: 'Requires licensed audio or original generation',
    canUseCommercially: false,
  },
  {
    id: 'adventure',
    name: 'Adventure Score',
    category: 'Adventure',
    description: 'Energetic music for journeys and discoveries.',
    mood: 'Exciting',
    duration: 'Flexible',
    licenseType: 'Requires licensed audio or original generation',
    canUseCommercially: false,
  },
  {
    id: 'gentle-emotional',
    name: 'Gentle Emotional Score',
    category: 'Emotional',
    description: 'Soft instrumental music for emotional scenes.',
    mood: 'Calm',
    duration: 'Flexible',
    licenseType: 'Requires licensed audio or original generation',
    canUseCommercially: false,
  },
  {
    id: 'suspense',
    name: 'Suspense Atmosphere',
    category: 'Suspense',
    description: 'Atmospheric music for mysterious fictional scenes.',
    mood: 'Mysterious',
    duration: 'Flexible',
    licenseType: 'Requires licensed audio or original generation',
    canUseCommercially: false,
  },
  {
    id: 'comedy',
    name: 'Playful Comedy',
    category: 'Comedy',
    description: 'Lighthearted music for funny scenes.',
    mood: 'Playful',
    duration: 'Flexible',
    licenseType: 'Requires licensed audio or original generation',
    canUseCommercially: false,
  },
  {
    id: 'electronic',
    name: 'Electronic Future',
    category: 'Science Fiction',
    description: 'Electronic-style music for futuristic environments.',
    mood: 'Futuristic',
    duration: 'Flexible',
    licenseType: 'Requires licensed audio or original generation',
    canUseCommercially: false,
  },
  {
    id: 'corporate',
    name: 'Corporate Inspiration',
    category: 'Business',
    description: 'Professional background music for advertisements.',
    mood: 'Positive',
    duration: 'Flexible',
    licenseType: 'Requires licensed audio or original generation',
    canUseCommercially: false,
  },
  {
    id: 'ambient',
    name: 'Ambient Background',
    category: 'Ambient',
    description: 'Subtle background music for narration and scenery.',
    mood: 'Peaceful',
    duration: 'Flexible',
    licenseType: 'Requires licensed audio or original generation',
    canUseCommercially: false,
  },
  {
    id: 'piano',
    name: 'Soft Piano',
    category: 'Instrumental',
    description: 'Simple piano-style instrumental background.',
    mood: 'Gentle',
    duration: 'Flexible',
    licenseType: 'Requires licensed audio or original generation',
    canUseCommercially: false,
  },
  {
    id: 'original-ai',
    name: 'Original AI Music',
    category: 'AI Generated',
    description: 'A new soundtrack created for the movie project.',
    mood: 'Custom',
    duration: 'User defined',
    licenseType: 'Check the connected provider terms',
    canUseCommercially: false,
  },
];

export const soundEffectTemplates: SoundEffectTemplate[] = [
  {
    id: 'rain',
    name: 'Rain',
    category: 'Nature',
    description: 'Rain ambience for outdoor scenes.',
  },
  {
    id: 'wind',
    name: 'Wind',
    category: 'Nature',
    description: 'Wind ambience for landscapes.',
  },
  {
    id: 'birds',
    name: 'Birds',
    category: 'Nature',
    description: 'Bird sounds for natural environments.',
  },
  {
    id: 'city',
    name: 'City Ambience',
    category: 'Environment',
    description: 'General background atmosphere for city scenes.',
  },
  {
    id: 'crowd',
    name: 'Crowd Ambience',
    category: 'Environment',
    description: 'Background crowd atmosphere.',
  },
  {
    id: 'footsteps',
    name: 'Footsteps',
    category: 'Movement',
    description: 'Footstep sound effects.',
  },
  {
    id: 'door',
    name: 'Door Sound',
    category: 'Objects',
    description: 'Door opening and closing sound effects.',
  },
  {
    id: 'vehicle',
    name: 'Vehicle Ambience',
    category: 'Transport',
    description: 'General vehicle and traffic ambience.',
  },
  {
    id: 'water',
    name: 'Water',
    category: 'Nature',
    description: 'Flowing water and ocean ambience.',
  },
  {
    id: 'custom-effect',
    name: 'Custom Sound Effect',
    category: 'Custom',
    description: 'Add your own sound effect.',
  },
];

export const voiceoverTemplates: VoiceoverTemplate[] = [
  {
    id: 'professional',
    name: 'Professional Narrator',
    category: 'Narration',
    description: 'Clear and informative narration.',
    tone: 'Professional',
  },
  {
    id: 'documentary',
    name: 'Documentary Voice',
    category: 'Narration',
    description: 'Steady storytelling for documentaries.',
    tone: 'Informative',
  },
  {
    id: 'energetic',
    name: 'Energetic Voice',
    category: 'Advertisement',
    description: 'Lively narration for promotional videos.',
    tone: 'Energetic',
  },
  {
    id: 'calm',
    name: 'Calm Voice',
    category: 'Narration',
    description: 'Relaxed narration for peaceful scenes.',
    tone: 'Calm',
  },
  {
    id: 'dramatic',
    name: 'Dramatic Voice',
    category: 'Storytelling',
    description: 'Expressive narration for fictional stories.',
    tone: 'Dramatic',
  },
  {
    id: 'custom-voice',
    name: 'Custom Voice Style',
    category: 'Custom',
    description: 'Describe the narration style you want.',
    tone: 'Custom',
  },
];

export const getMusicByCategory = (category: string) =>
  musicTemplates.filter((music) => music.category === category);

export const getSoundEffectsByCategory = (category: string) =>
  soundEffectTemplates.filter(
    (effect) => effect.category === category
  );

export const getVoiceoversByCategory = (category: string) =>
  voiceoverTemplates.filter(
    (voice) => voice.category === category
  );

export const musicCategories = [
  'Cinematic',
  'Adventure',
  'Emotional',
  'Suspense',
  'Comedy',
  'Science Fiction',
  'Business',
  'Ambient',
  'Instrumental',
  'AI Generated',
];
