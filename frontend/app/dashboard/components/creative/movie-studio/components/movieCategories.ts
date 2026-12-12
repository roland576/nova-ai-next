
export interface MovieCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  suggestedStyles: string[];
  suggestedMusic: string[];
  suggestedScenes: string[];
}

export const movieCategories: MovieCategory[] = [
  {
    id: 'action',
    name: 'Action',
    description: 'Exciting stories with adventure and dramatic challenges.',
    icon: '⚡',
    suggestedStyles: ['Cinematic', 'Realistic', '3D Animation'],
    suggestedMusic: ['Epic Orchestra', 'Electronic Action'],
    suggestedScenes: ['Modern City', 'Mountains', 'Stadium'],
  },
  {
    id: 'horror',
    name: 'Horror',
    description: 'Suspenseful fictional stories and mysterious events.',
    icon: '👻',
    suggestedStyles: ['Dark Cinematic', '3D Animation'],
    suggestedMusic: ['Suspense', 'Dark Ambient'],
    suggestedScenes: ['Forest', 'Abandoned House', 'Night City'],
  },
  {
    id: 'comedy',
    name: 'Comedy',
    description: 'Funny stories designed to entertain audiences.',
    icon: '😂',
    suggestedStyles: ['Cartoon', 'Realistic', '3D Animation'],
    suggestedMusic: ['Playful', 'Upbeat'],
    suggestedScenes: ['School', 'Home', 'Office'],
  },
  {
    id: 'cartoon',
    name: 'Cartoon',
    description: 'Animated stories with imaginative characters.',
    icon: '🎨',
    suggestedStyles: ['2D Cartoon', '3D Animation', 'Anime'],
    suggestedMusic: ['Playful', 'Adventure'],
    suggestedScenes: ['Fantasy Kingdom', 'School', 'Outer Space'],
  },
  {
    id: 'sci-fi',
    name: 'Science Fiction',
    description: 'Stories about futuristic technology and imaginary worlds.',
    icon: '🚀',
    suggestedStyles: ['Futuristic', '3D Animation', 'Cinematic'],
    suggestedMusic: ['Electronic', 'Space Ambient'],
    suggestedScenes: ['Outer Space', 'Future City', 'Laboratory'],
  },
  {
    id: 'adventure',
    name: 'Adventure',
    description: 'Journeys, discoveries and exciting fictional experiences.',
    icon: '🧭',
    suggestedStyles: ['Cinematic', 'Realistic', '3D Animation'],
    suggestedMusic: ['Adventure Orchestra', 'Epic'],
    suggestedScenes: ['Forest', 'Beach', 'Mountains'],
  },
  {
    id: 'drama',
    name: 'Drama',
    description: 'Character-focused stories with emotional themes.',
    icon: '🎭',
    suggestedStyles: ['Cinematic', 'Realistic'],
    suggestedMusic: ['Gentle Emotional Score', 'Piano'],
    suggestedScenes: ['Home', 'Office', 'Countryside'],
  },
  {
    id: 'romance',
    name: 'Romance',
    description: 'Fictional stories about relationships and emotions.',
    icon: '🌹',
    suggestedStyles: ['Cinematic', 'Realistic', 'Animation'],
    suggestedMusic: ['Gentle Emotional Score', 'Soft Piano'],
    suggestedScenes: ['Garden', 'Beach', 'City'],
  },
  {
    id: 'documentary',
    name: 'Documentary',
    description: 'Informative films about real subjects and events.',
    icon: '🎥',
    suggestedStyles: ['Documentary', 'Realistic'],
    suggestedMusic: ['Ambient', 'Informative'],
    suggestedScenes: ['City', 'Countryside', 'Office'],
  },
  {
    id: 'fantasy',
    name: 'Fantasy',
    description: 'Imaginary worlds, magical settings and fictional adventures.',
    icon: '🐉',
    suggestedStyles: ['Fantasy Cinematic', '3D Animation'],
    suggestedMusic: ['Fantasy Orchestra', 'Magical Ambient'],
    suggestedScenes: ['Fantasy Kingdom', 'Ancient Forest', 'Mountains'],
  },
  {
    id: 'advertisement',
    name: 'Advertisement',
    description: 'Promotional films for products, services and businesses.',
    icon: '📢',
    suggestedStyles: ['Commercial', 'Cinematic', 'Modern'],
    suggestedMusic: ['Corporate', 'Upbeat'],
    suggestedScenes: ['Modern City', 'Office', 'Studio'],
  },
  {
    id: 'custom',
    name: 'Custom',
    description: 'Create a movie using your own creative direction.',
    icon: '✨',
    suggestedStyles: ['Custom'],
    suggestedMusic: ['Custom'],
    suggestedScenes: ['Custom'],
  },
];

export const getMovieCategory = (id: string) =>
  movieCategories.find((category) => category.id === id);

export const getMovieCategoryNames = () =>
  movieCategories.map((category) => category.name);
