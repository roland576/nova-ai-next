export type InstrumentCategory =
  | 'Drums & Percussion'
  | 'Piano & Keyboards'
  | 'Guitars & Strings'
  | 'Bass'
  | 'Synthesizers'
  | 'African Instruments'
  | 'Ambient & Cinematic'
  | 'Sound Effects';

export interface Instrument {
  id: string;
  name: string;
  category: InstrumentCategory;
  description: string;
  emoji: string;
  tags: string[];
}

export const instrumentCategories: InstrumentCategory[] = [
  'Drums & Percussion',
  'Piano & Keyboards',
  'Guitars & Strings',
  'Bass',
  'Synthesizers',
  'African Instruments',
  'Ambient & Cinematic',
  'Sound Effects',
];

export const instruments: Instrument[] = [
  {
    id: 'drum-kit',
    name: 'Acoustic Drum Kit',
    category: 'Drums & Percussion',
    description: 'A complete drum kit for building rhythmic foundations.',
    emoji: '🥁',
    tags: ['Drums', 'Rhythm', 'Live'],
  },
  {
    id: 'afro-percussion',
    name: 'Afro Percussion',
    category: 'Drums & Percussion',
    description: 'Percussion-inspired sounds for African music styles.',
    emoji: '🪘',
    tags: ['Afrobeats', 'Percussion'],
  },
  {
    id: 'electronic-drums',
    name: 'Electronic Drums',
    category: 'Drums & Percussion',
    description: 'Modern electronic drum sounds for contemporary beats.',
    emoji: '🎛️',
    tags: ['Electronic', 'Beats'],
  },
  {
    id: 'grand-piano',
    name: 'Grand Piano',
    category: 'Piano & Keyboards',
    description: 'A rich piano tone for melodies and chords.',
    emoji: '🎹',
    tags: ['Piano', 'Melody'],
  },
  {
    id: 'electric-piano',
    name: 'Electric Piano',
    category: 'Piano & Keyboards',
    description: 'A warm keyboard sound for soulful arrangements.',
    emoji: '🎹',
    tags: ['R&B', 'Soul'],
  },
  {
    id: 'guitar-acoustic',
    name: 'Acoustic Guitar',
    category: 'Guitars & Strings',
    description: 'Natural string tones for chords and melodies.',
    emoji: '🎸',
    tags: ['Acoustic', 'Strings'],
  },
  {
    id: 'guitar-electric',
    name: 'Electric Guitar',
    category: 'Guitars & Strings',
    description: 'Versatile electric guitar tones for different genres.',
    emoji: '🎸',
    tags: ['Electric', 'Rock'],
  },
  {
    id: 'bass-electric',
    name: 'Electric Bass',
    category: 'Bass',
    description: 'Low-frequency tones for groove and rhythm.',
    emoji: '🎸',
    tags: ['Bass', 'Groove'],
  },
  {
    id: 'sub-bass',
    name: 'Deep Sub Bass',
    category: 'Bass',
    description: 'Deep bass tones for modern music production.',
    emoji: '🔊',
    tags: ['Sub', 'Modern'],
  },
  {
    id: 'analog-synth',
    name: 'Analog Synth',
    category: 'Synthesizers',
    description: 'Classic synthesizer-style tones and textures.',
    emoji: '🎛️',
    tags: ['Synth', 'Electronic'],
  },
  {
    id: 'digital-synth',
    name: 'Digital Synth',
    category: 'Synthesizers',
    description: 'Modern digital tones for creative sound design.',
    emoji: '🎚️',
    tags: ['Digital', 'Sound Design'],
  },
  {
    id: 'african-drum',
    name: 'African Hand Drum',
    category: 'African Instruments',
    description: 'Traditional hand-drum-inspired rhythmic sound.',
    emoji: '🪘',
    tags: ['African', 'Traditional'],
  },
  {
    id: 'kalimba',
    name: 'Kalimba',
    category: 'African Instruments',
    description: 'Bright, gentle tones for melodic patterns.',
    emoji: '🎶',
    tags: ['African', 'Melody'],
  },
  {
    id: 'marimba',
    name: 'Marimba',
    category: 'African Instruments',
    description: 'Resonant wooden-bar tones for rhythmic melodies.',
    emoji: '🎼',
    tags: ['Percussion', 'Melody'],
  },
  {
    id: 'cinematic-pad',
    name: 'Cinematic Pad',
    category: 'Ambient & Cinematic',
    description: 'Atmospheric textures for film and background music.',
    emoji: '🌌',
    tags: ['Cinematic', 'Ambient'],
  },
  {
    id: 'soundscape',
    name: 'Ambient Soundscape',
    category: 'Ambient & Cinematic',
    description: 'Background textures for immersive sound environments.',
    emoji: '🌫️',
    tags: ['Ambient', 'Atmosphere'],
  },
  {
    id: 'swoosh',
    name: 'Cinematic Swoosh',
    category: 'Sound Effects',
    description: 'A transition-style effect for creative projects.',
    emoji: '💨',
    tags: ['Transition', 'Effect'],
  },
  {
    id: 'impact',
    name: 'Cinematic Impact',
    category: 'Sound Effects',
    description: 'A dramatic impact-style effect for productions.',
    emoji: '💥',
    tags: ['Impact', 'Cinematic'],
  },
];
