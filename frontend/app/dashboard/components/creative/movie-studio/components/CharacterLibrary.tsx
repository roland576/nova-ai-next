
'use client';

import type { CharacterAsset } from '../types/movie';

interface CharacterLibraryProps {
  selectedCharacters: CharacterAsset[];
  onCharactersChange: (characters: CharacterAsset[]) => void;
}

const characterTemplates: CharacterAsset[] = [
  {
    id: 'hero-01',
    name: 'The Hero',
    role: 'Main Character',
    description: 'A brave and determined character who leads the story.',
    appearance: 'Athletic build, confident expression and distinctive features.',
    clothing: 'Modern adventure outfit',
    voice: 'Confident and expressive',
  },
  {
    id: 'leader-01',
    name: 'The Leader',
    role: 'Supporting Character',
    description: 'A wise and responsible character who guides others.',
    appearance: 'Mature appearance with a calm expression.',
    clothing: 'Formal or professional clothing',
    voice: 'Calm and authoritative',
  },
  {
    id: 'scientist-01',
    name: 'The Scientist',
    role: 'Specialist',
    description: 'An intelligent character who solves difficult problems.',
    appearance: 'Thoughtful expression and creative personality.',
    clothing: 'Laboratory coat or modern clothing',
    voice: 'Clear and informative',
  },
  {
    id: 'explorer-01',
    name: 'The Explorer',
    role: 'Adventurer',
    description: 'A curious character who discovers new places.',
    appearance: 'Energetic expression and adventurous style.',
    clothing: 'Outdoor exploration outfit',
    voice: 'Energetic and curious',
  },
  {
    id: 'villain-01',
    name: 'The Rival',
    role: 'Antagonist',
    description: 'A fictional rival who creates challenges in the storyline.',
    appearance: 'Mysterious expression and distinctive style.',
    clothing: 'Dark cinematic outfit',
    voice: 'Serious and dramatic',
  },
  {
    id: 'robot-01',
    name: 'The Robot',
    role: 'Animated Character',
    description: 'A fictional intelligent robot for science-fiction stories.',
    appearance: 'Metallic body with glowing digital details.',
    clothing: 'Futuristic robotic design',
    voice: 'Electronic and friendly',
  },
  {
    id: 'cartoon-01',
    name: 'The Cartoon Friend',
    role: 'Animated Supporting Character',
    description: 'A cheerful animated character for family-friendly stories.',
    appearance: 'Colourful cartoon design with expressive features.',
    clothing: 'Bright animated outfit',
    voice: 'Friendly and playful',
  },
  {
    id: 'narrator-01',
    name: 'The Narrator',
    role: 'Narrator',
    description: 'Introduces scenes and explains important events.',
    appearance: 'Customisable narrator design.',
    clothing: 'Custom outfit',
    voice: 'Clear storytelling voice',
  },
];

export default function CharacterLibrary({
  selectedCharacters,
  onCharactersChange,
}: CharacterLibraryProps) {
  const isSelected = (id: string) =>
    selectedCharacters.some((character) => character.id === id);

  const toggleCharacter = (character: CharacterAsset) => {
    if (isSelected(character.id)) {
      onCharactersChange(
        selectedCharacters.filter((item) => item.id !== character.id)
      );
    } else {
      onCharactersChange([...selectedCharacters, character]);
    }
  };

  return (
    <section className="w-full space-y-5 rounded-2xl border border-white/10 bg-[#101a2b] p-5 text-white">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">Character Library</h2>
          <p className="mt-2 text-sm text-slate-400">
            Choose fictional characters for your movie.
          </p>
        </div>

        <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-2 text-xs font-semibold text-cyan-300">
          {selectedCharacters.length} Selected
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {characterTemplates.map((character) => {
          const selected = isSelected(character.id);

          return (
            <button
              key={character.id}
              type="button"
              onClick={() => toggleCharacter(character)}
              aria-pressed={selected}
              className={`rounded-xl border p-4 text-left transition-all ${
                selected
                  ? 'border-cyan-400 bg-cyan-400/10'
                  : 'border-white/10 bg-[#0b1220] hover:border-cyan-400/50'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-bold">{character.name}</h3>
                  <p className="mt-1 text-xs text-cyan-300">
                    {character.role}
                  </p>
                </div>

                <span className="text-sm font-bold text-cyan-300">
                  {selected ? '✓' : '+'}
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                {character.description}
              </p>

              <div className="mt-4 space-y-2 border-t border-white/10 pt-3 text-xs">
                <p>
                  <span className="text-slate-500">Appearance: </span>
                  <span className="text-slate-300">
                    {character.appearance}
                  </span>
                </p>

                <p>
                  <span className="text-slate-500">Clothing: </span>
                  <span className="text-slate-300">
                    {character.clothing}
                  </span>
                </p>

                <p>
                  <span className="text-slate-500">Voice: </span>
                  <span className="text-slate-300">
                    {character.voice}
                  </span>
                </p>
              </div>

              <div className="mt-4 text-xs font-semibold text-cyan-300">
                {selected ? 'Selected — Remove' : 'Add Character +'}
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
        <h3 className="font-semibold text-cyan-300">
          Selected Movie Characters
        </h3>

        {selectedCharacters.length === 0 ? (
          <p className="mt-2 text-sm text-slate-400">
            No characters selected yet. Choose characters from the library.
          </p>
        ) : (
          <div className="mt-3 flex flex-wrap gap-2">
            {selectedCharacters.map((character) => (
              <span
                key={character.id}
                className="rounded-full border border-cyan-400/30 bg-[#0b1220] px-3 py-2 text-xs text-cyan-200"
              >
                {character.name}
              </span>
            ))}
          </div>
        )}
      </div>

      <p className="text-xs leading-relaxed text-slate-500">
        These are fictional character templates. Actual character images,
        animation and voice generation require connected AI production services.
      </p>
    </section>
  );
}
