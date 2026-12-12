
export interface CharacterTemplate {
  id: string;
  name: string;
  role: string;
  description: string;
  appearance: string;
  clothing: string;
  voice: string;
  category: string;
}

export const characterTemplates: CharacterTemplate[] = [
  {
    id: 'hero',
    name: 'The Hero',
    role: 'Main Character',
    description: 'A brave fictional character who leads the story.',
    appearance: 'Confident expression and distinctive hairstyle.',
    clothing: 'Adventure outfit',
    voice: 'Confident and clear',
    category: 'Main Characters',
  },
  {
    id: 'heroine',
    name: 'The Heroine',
    role: 'Main Character',
    description: 'A clever and courageous fictional lead character.',
    appearance: 'Expressive face and distinctive hairstyle.',
    clothing: 'Modern adventure outfit',
    voice: 'Clear and confident',
    category: 'Main Characters',
  },
  {
    id: 'villain',
    name: 'The Villain',
    role: 'Antagonist',
    description: 'A fictional character who creates challenges in the story.',
    appearance: 'Mysterious expression and dramatic styling.',
    clothing: 'Dark cinematic costume',
    voice: 'Deep dramatic voice',
    category: 'Main Characters',
  },
  {
    id: 'best-friend',
    name: 'The Best Friend',
    role: 'Supporting Character',
    description: 'A loyal friend who supports the main character.',
    appearance: 'Friendly expression and casual appearance.',
    clothing: 'Casual everyday clothing',
    voice: 'Warm and cheerful',
    category: 'Supporting Characters',
  },
  {
    id: 'mentor',
    name: 'The Mentor',
    role: 'Supporting Character',
    description: 'An experienced character who provides guidance.',
    appearance: 'Wise and thoughtful appearance.',
    clothing: 'Classic professional outfit',
    voice: 'Calm and experienced',
    category: 'Supporting Characters',
  },
  {
    id: 'detective',
    name: 'The Detective',
    role: 'Investigator',
    description: 'A fictional investigator who solves mysteries.',
    appearance: 'Observant expression and focused appearance.',
    clothing: 'Detective coat',
    voice: 'Serious and thoughtful',
    category: 'Special Characters',
  },
  {
    id: 'scientist',
    name: 'The Scientist',
    role: 'Expert',
    description: 'An intelligent character who explores discoveries.',
    appearance: 'Curious expression and professional appearance.',
    clothing: 'Laboratory coat',
    voice: 'Clear and informative',
    category: 'Special Characters',
  },
  {
    id: 'comedian',
    name: 'The Comedian',
    role: 'Entertainment',
    description: 'A funny fictional character who brings humour.',
    appearance: 'Expressive face and playful styling.',
    clothing: 'Colourful casual outfit',
    voice: 'Energetic and playful',
    category: 'Special Characters',
  },
  {
    id: 'narrator',
    name: 'The Narrator',
    role: 'Voice Character',
    description: 'A character who tells the story to the audience.',
    appearance: 'Customizable appearance.',
    clothing: 'Custom outfit',
    voice: 'Professional narration',
    category: 'Voice Characters',
  },
  {
    id: 'custom-character',
    name: 'Custom Character',
    role: 'User Created',
    description: 'Create an original fictional character for your movie.',
    appearance: 'Custom appearance',
    clothing: 'Custom clothing',
    voice: 'Custom voice',
    category: 'Custom Characters',
  },
];

export const getCharacterById = (id: string) =>
  characterTemplates.find((character) => character.id === id);

export const getCharactersByCategory = (category: string) =>
  characterTemplates.filter(
    (character) => character.category === category
  );

export const characterCategories = [
  'Main Characters',
  'Supporting Characters',
  'Special Characters',
  'Voice Characters',
  'Custom Characters',
];
