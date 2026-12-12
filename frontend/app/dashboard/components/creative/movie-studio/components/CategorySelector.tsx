
'use client';

import React from 'react';

interface CategorySelectorProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  {
    name: 'Action',
    description: 'Exciting adventures and action stories.',
    icon: '⚡',
  },
  {
    name: 'Horror',
    description: 'Suspenseful and frightening fictional stories.',
    icon: '👻',
  },
  {
    name: 'Comedy',
    description: 'Funny stories and entertaining moments.',
    icon: '😂',
  },
  {
    name: 'Cartoon',
    description: 'Animated characters and imaginative worlds.',
    icon: '🎨',
  },
  {
    name: 'Sci-Fi',
    description: 'Future technology and space adventures.',
    icon: '🚀',
  },
  {
    name: 'Adventure',
    description: 'Exploration, discovery and exciting journeys.',
    icon: '🌍',
  },
  {
    name: 'Drama',
    description: 'Emotional and meaningful stories.',
    icon: '🎭',
  },
  {
    name: 'Romance',
    description: 'Fictional stories about relationships.',
    icon: '🌹',
  },
  {
    name: 'Documentary',
    description: 'Educational and factual storytelling.',
    icon: '🎥',
  },
  {
    name: 'Fantasy',
    description: 'Magical worlds and imaginary characters.',
    icon: '🐉',
  },
  {
    name: 'Advertisement',
    description: 'Promotional and business videos.',
    icon: '📢',
  },
  {
    name: 'Custom',
    description: 'Create your own unique movie category.',
    icon: '✨',
  },
];

export default function CategorySelector({
  selectedCategory,
  onCategoryChange,
}: CategorySelectorProps) {
  return (
    <section className="w-full space-y-5 rounded-2xl border border-white/10 bg-[#101a2b] p-5 text-white">

      <div>
        <h2 className="text-xl font-bold">
          Choose Your Movie Category
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Select the genre that best describes the movie you want to create.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((category) => {
          const selected = selectedCategory === category.name;

          return (
            <button
              key={category.name}
              type="button"
              onClick={() => onCategoryChange(category.name)}
              aria-pressed={selected}
              className={`rounded-xl border p-4 text-left transition-all duration-200 ${
                selected
                  ? 'border-cyan-400 bg-cyan-400/10 shadow-lg shadow-cyan-500/10'
                  : 'border-white/10 bg-[#0b1220] hover:border-cyan-400/50 hover:bg-white/5'
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-2xl">
                  {category.icon}
                </span>

                {selected && (
                  <span className="text-sm font-bold text-cyan-300">
                    ✓
                  </span>
                )}
              </div>

              <h3 className="text-sm font-bold">
                {category.name}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {category.description}
              </p>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
        <p className="text-sm text-slate-300">
          Selected category:
          <span className="ml-2 font-bold text-cyan-300">
            {selectedCategory || 'Not selected'}
          </span>
        </p>
      </div>

    </section>
  );
}
