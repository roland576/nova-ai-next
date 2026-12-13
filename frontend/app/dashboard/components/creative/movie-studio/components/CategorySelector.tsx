
'use client';

import React from 'react';
import type { MovieCategory } from '../types/movie';

interface CategorySelectorProps {
  selectedCategory: MovieCategory | '';
  onCategoryChange: (category: MovieCategory) => void;
}

const categories: {
  name: MovieCategory;
  description: string;
  icon: string;
}[] = [
  {
    name: 'Advertisement',
    description: 'Create promotional videos for businesses, products and services.',
    icon: '📢',
  },
  {
    name: 'Film',
    description: 'Create fictional movies, short films and cinematic stories.',
    icon: '🎬',
  },
  {
    name: 'Documentary',
    description: 'Create educational, informative and factual productions.',
    icon: '🎥',
  },
  {
    name: 'Social Media',
    description: 'Create engaging videos for social media platforms.',
    icon: '📱',
  },
  {
    name: 'Promotional',
    description: 'Create promotional videos for events, brands and campaigns.',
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
          Select the production category that best describes your project.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const selected = selectedCategory === category.name;

          return (
            <button
              key={category.name}
              type="button"
              onClick={() => onCategoryChange(category.name)}
              aria-pressed={selected}
              className={`rounded-xl border p-4 text-left transition-all ${
                selected
                  ? 'border-cyan-400 bg-cyan-400/10 shadow-lg shadow-cyan-500/10'
                  : 'border-white/10 bg-[#0b1220] hover:border-cyan-400/50'
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-2xl">{category.icon}</span>
                {selected && (
                  <span className="font-bold text-cyan-300">✓</span>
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
