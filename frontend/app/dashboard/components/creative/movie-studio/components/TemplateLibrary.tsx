
'use client';

import React, { useMemo, useState } from 'react';

interface Template {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  style: string;
}

const templates: Template[] = [
  {
    id: 'action-trailer',
    name: 'Action Movie Trailer',
    category: 'Movie',
    description: 'A dramatic trailer structure with exciting scenes.',
    icon: '🎬',
    style: 'Cinematic',
  },
  {
    id: 'documentary-story',
    name: 'Documentary Story',
    category: 'Movie',
    description: 'A structured documentary with narration and interviews.',
    icon: '📽️',
    style: 'Realistic',
  },
  {
    id: 'cartoon-adventure',
    name: 'Cartoon Adventure',
    category: 'Movie',
    description: 'An animated adventure with fictional characters.',
    icon: '🎨',
    style: 'Animation',
  },
  {
    id: 'hero-character',
    name: 'Hero Character',
    category: 'Character',
    description: 'A fictional main character for your story.',
    icon: '🦸',
    style: 'Adventure',
  },
  {
    id: 'detective-character',
    name: 'Detective',
    category: 'Character',
    description: 'A mystery-solving fictional character.',
    icon: '🕵️',
    style: 'Mystery',
  },
  {
    id: 'fantasy-character',
    name: 'Fantasy Character',
    category: 'Character',
    description: 'A fictional character for fantasy stories.',
    icon: '🧙',
    style: 'Fantasy',
  },
  {
    id: 'modern-city',
    name: 'Modern City',
    category: 'Scene',
    description: 'A modern urban environment.',
    icon: '🌆',
    style: 'Urban',
  },
  {
    id: 'forest-world',
    name: 'Forest Environment',
    category: 'Scene',
    description: 'A natural forest environment.',
    icon: '🌲',
    style: 'Nature',
  },
  {
    id: 'space-world',
    name: 'Space Environment',
    category: 'Scene',
    description: 'A futuristic outer-space setting.',
    icon: '🚀',
    style: 'Sci-Fi',
  },
  {
    id: 'cinematic-music',
    name: 'Cinematic Music',
    category: 'Music',
    description: 'Background score for dramatic scenes.',
    icon: '🎵',
    style: 'Cinematic',
  },
  {
    id: 'suspense-sounds',
    name: 'Suspense Sounds',
    category: 'Music',
    description: 'Atmospheric sounds for mystery scenes.',
    icon: '🎧',
    style: 'Suspense',
  },
  {
    id: 'smooth-transition',
    name: 'Smooth Transition',
    category: 'Effects',
    description: 'A smooth visual transition between scenes.',
    icon: '✨',
    style: 'Minimal',
  },
  {
    id: 'cinematic-transition',
    name: 'Cinematic Transition',
    category: 'Effects',
    description: 'A dramatic transition between shots.',
    icon: '⚡',
    style: 'Cinematic',
  },
  {
    id: 'movie-intro',
    name: 'Movie Introduction',
    category: 'Intro & Outro',
    description: 'An opening sequence for your movie.',
    icon: '🎞️',
    style: 'Professional',
  },
  {
    id: 'movie-ending',
    name: 'Movie Ending',
    category: 'Intro & Outro',
    description: 'A closing sequence with credits.',
    icon: '🏁',
    style: 'Professional',
  },
];

const categories = [
  'All',
  'Movie',
  'Character',
  'Scene',
  'Music',
  'Effects',
  'Intro & Outro',
  'My Templates',
];

export default function TemplateLibrary() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedTemplate, setSelectedTemplate] =
    useState<Template | null>(null);
  const [myTemplates, setMyTemplates] = useState<Template[]>([]);
  const [newName, setNewName] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newCategory, setNewCategory] = useState('Movie');
  const [showCreator, setShowCreator] = useState(false);

  const filteredTemplates = useMemo(() => {
    const source =
      activeCategory === 'My Templates'
        ? myTemplates
        : [...templates, ...myTemplates];

    return source.filter((template) => {
      const matchesCategory =
        activeCategory === 'All' ||
        activeCategory === 'My Templates' ||
        template.category === activeCategory;

      const matchesSearch =
        template.name.toLowerCase().includes(search.toLowerCase()) ||
        template.description.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search, myTemplates]);

  const createTemplate = () => {
    if (!newName.trim()) return;

    const template: Template = {
      id: `custom-${Date.now()}`,
      name: newName.trim(),
      category: newCategory,
      description: newDescription.trim() || 'My custom production template.',
      icon: '⭐',
      style: 'Custom',
    };

    setMyTemplates((previous) => [...previous, template]);
    setNewName('');
    setNewDescription('');
    setShowCreator(false);
    setActiveCategory('My Templates');
  };

  return (
    <section className="w-full space-y-6 rounded-2xl border border-white/10 bg-[#101a2b] p-5 text-white">

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">Production Template Library</h2>
          <p className="mt-2 text-sm text-slate-400">
            Explore reusable templates for different parts of your movie.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreator(!showCreator)}
          className="rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950"
        >
          + Create Template
        </button>
      </div>

      {showCreator && (
        <div className="space-y-4 rounded-xl border border-cyan-400/30 bg-[#0b1220] p-4">
          <h3 className="font-semibold">Create Your Template</h3>

          <div>
            <label className="mb-2 block text-xs text-slate-400">
              Template Name
            </label>
            <input
              value={newName}
              onChange={(event) => setNewName(event.target.value)}
              placeholder="Enter template name..."
              className="w-full rounded-lg border border-white/10 bg-[#101a2b] p-3 text-sm text-white outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs text-slate-400">
              Category
            </label>
            <select
              value={newCategory}
              onChange={(event) => setNewCategory(event.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#101a2b] p-3 text-sm text-white"
            >
              <option value="Movie">Movie</option>
              <option value="Character">Character</option>
              <option value="Scene">Scene</option>
              <option value="Music">Music</option>
              <option value="Effects">Effects</option>
              <option value="Intro & Outro">Intro & Outro</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs text-slate-400">
              Description
            </label>
            <textarea
              value={newDescription}
              onChange={(event) => setNewDescription(event.target.value)}
              rows={3}
              placeholder="Describe your template..."
              className="w-full rounded-lg border border-white/10 bg-[#101a2b] p-3 text-sm text-white outline-none focus:border-cyan-400"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={createTemplate}
              disabled={!newName.trim()}
              className="rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 disabled:opacity-40"
            >
              Save Template
            </button>

            <button
              type="button"
              onClick={() => setShowCreator(false)}
              className="rounded-lg border border-white/10 px-4 py-2 text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search templates..."
          className="w-full rounded-xl border border-white/10 bg-[#0b1220] p-3 text-sm text-white outline-none focus:border-cyan-400"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`shrink-0 rounded-lg px-4 py-2 text-xs font-medium ${
              activeCategory === category
                ? 'bg-cyan-400 text-slate-950'
                : 'border border-white/10 bg-[#0b1220] text-slate-300'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filteredTemplates.map((template) => (
          <div
            key={template.id}
            className="rounded-xl border border-white/10 bg-[#0b1220] p-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-3xl">{template.icon}</span>
              <span className="rounded-full bg-white/5 px-2 py-1 text-xs text-slate-400">
                {template.category}
              </span>
            </div>

            <h3 className="mt-3 text-sm font-semibold">
              {template.name}
            </h3>

            <p className="mt-2 min-h-10 text-xs leading-5 text-slate-400">
              {template.description}
            </p>

            <p className="mt-2 text-xs text-cyan-300">
              Style: {template.style}
            </p>

            <button
              type="button"
              onClick={() => setSelectedTemplate(template)}
              className="mt-4 w-full rounded-lg border border-cyan-400/30 px-3 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-400/10"
            >
              View Template
            </button>
          </div>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="rounded-xl border border-white/10 bg-[#0b1220] p-8 text-center">
          <p className="text-sm text-slate-400">
            No templates found. Try another search or create your own.
          </p>
        </div>
      )}

      {selectedTemplate && (
        <div className="rounded-xl border border-cyan-400/30 bg-[#0b1220] p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-3xl">{selectedTemplate.icon}</span>
              <h3 className="mt-2 font-bold">
                {selectedTemplate.name}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setSelectedTemplate(null)}
              className="rounded-lg border border-white/10 px-3 py-2 text-xs"
            >
              Close
            </button>
          </div>

          <p className="mt-3 text-sm text-slate-400">
            {selectedTemplate.description}
          </p>

          <p className="mt-2 text-xs text-slate-500">
            Category: {selectedTemplate.category} · Style: {selectedTemplate.style}
          </p>

          <p className="mt-4 text-xs text-cyan-300">
            Template details are available. Applying templates to the movie
            workflow will be connected during integration.
          </p>
        </div>
      )}

      <div className="rounded-xl border border-white/10 bg-[#0b1220] p-4">
        <h3 className="font-semibold">My Template Collection</h3>
        <p className="mt-2 text-sm text-slate-400">
          Custom templates created in this session: {myTemplates.length}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Permanent saving and synchronisation across devices will be added
          when the NOVA backend is connected.
        </p>
      </div>

    </section>
  );
}
