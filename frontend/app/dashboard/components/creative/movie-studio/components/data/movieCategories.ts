
import type { MovieCategory as MovieCategoryType } from '../types/movie';

export interface MovieCategoryItem {
  id: string;
  name: MovieCategoryType;
  description: string;
  icon: string;
  suggestedStyles: string[];
  suggestedMusic: string[];
  suggestedScenes: string[];
}

export const movieCategories: MovieCategoryItem[] = [
  {
    id: 'advertisement',
    name: 'Advertisement',
    description: 'Create promotional videos for products, services and businesses.',
    icon: '📢',
    suggestedStyles: ['Commercial', 'Cinematic', 'Modern'],
    suggestedMusic: ['Corporate', 'Upbeat'],
    suggestedScenes: ['Modern City', 'Office', 'Studio'],
  },
  {
    id: 'film',
    name: 'Film',
    description: 'Create original fictional movies with characters and storylines.',
    icon: '🎬',
    suggestedStyles: ['Cinematic', 'Realistic', '3D Animation'],
    suggestedMusic: ['Cinematic Orchestra', 'Adventure'],
    suggestedScenes: ['City', 'Countryside', 'Fantasy Kingdom'],
  },
  {
    id: 'documentary',
    name: 'Documentary',
    description: 'Create informative videos about real subjects and events.',
    icon: '🎥',
    suggestedStyles: ['Documentary', 'Realistic'],
    suggestedMusic: ['Ambient', 'Informative'],
    suggestedScenes: ['City', 'Countryside', 'Office'],
  },
  {
    id: 'social-media',
    name: 'Social Media',
    description: 'Create engaging videos for social media platforms.',
    icon: '📱',
    suggestedStyles: ['Modern', 'Cinematic', 'Animation'],
    suggestedMusic: ['Upbeat', 'Electronic'],
    suggestedScenes: ['Studio', 'City', 'Outdoor'],
  },
  {
    id: 'promotional',
    name: 'Promotional',
    description: 'Create videos promoting brands, events and organisations.',
    icon: '🚀',
    suggestedStyles: ['Commercial', 'Modern', 'Cinematic'],
    suggestedMusic: ['Corporate', 'Inspirational'],
    suggestedScenes: ['Studio', 'Office', 'Event Venue'],
  },
];

export const getMovieCategory = (id: string) =>
  movieCategories.find((category) => category.id === id);

export const getMovieCategoryNames = () =>
  movieCategories.map((category) => category.name);
