'use client';

import React, { useMemo, useState } from 'react';
import { Search, Music2, SlidersHorizontal, X, Sparkles } from 'lucide-react';
import {
  instruments,
  instrumentCategories,
  type InstrumentCategory,
} from '../data/instrumentData';

interface InstrumentLibraryProps {
  onSelectInstrument?: (instrument: (typeof instruments)[number]) => void;
  onClose?: () => void;
}

export default function InstrumentLibrary({
  onSelectInstrument,
  onClose,
}: InstrumentLibraryProps) {
  const [activeCategory, setActiveCategory] = useState<
    InstrumentCategory | 'All'
  >('All');

  const [search, setSearch] = useState('');
  const [selectedInstrument, setSelectedInstrument] = useState<string | null>(
    null
  );

  const filteredInstruments = useMemo(() => {
    return instruments.filter((instrument) => {
      const matchesCategory =
        activeCategory === 'All' ||
        instrument.category === activeCategory;

      const searchText = search.toLowerCase();

      const matchesSearch =
        instrument.name.toLowerCase().includes(searchText) ||
        instrument.category.toLowerCase().includes(searchText) ||
        instrument.tags.some((tag) =>
          tag.toLowerCase().includes(searchText)
        );

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const handleSelect = (instrument: (typeof instruments)[number]) => {
    setSelectedInstrument(instrument.id);
    onSelectInstrument?.(instrument);
  };

  return (
    <div className="min-h-screen bg-[#080e1b] text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-7">

        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-sm mb-2">
              <Sparkles size={16} />
              NOVA AI MUSIC STUDIO
            </div>

            <h1 className="text-2xl md:text-3xl font-bold">
              Instrument & Sound Library
            </h1>

            <p className="text-slate-400 mt-2 text-sm">
              Explore instruments and sound categories for your music projects.
            </p>
          </div>

          {onClose && (
            <button
              onClick={onClose}
              className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10"
              aria-label="Close instrument library"
            >
              <X size={20} />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 relative">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search instruments, sounds or genres..."
              className="w-full bg-[#111c2e] border border-white/10 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-cyan-400"
            />
          </div>

          <div className="bg-[#111c2e] border border-white/10 rounded-xl p-4 flex items-center gap-3">
            <Music2 className="text-cyan-400" size={22} />
            <div>
              <p className="text-xs text-slate-400">Available instruments</p>
              <p className="text-xl font-bold">{instruments.length}</p>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3 text-sm text-slate-400">
            <SlidersHorizontal size={16} />
            Browse categories
          </div>

          <div className="flex gap-2 overflow-x-auto pb-3">
            <button
              onClick={() => setActiveCategory('All')}
              className={`shrink-0 px-4 py-2 rounded-full text-sm border transition ${
                activeCategory === 'All'
                  ? 'bg-cyan-400 text-slate-950 border-cyan-400'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:border-cyan-400'
              }`}
            >
              All instruments
            </button>

            {instrumentCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm border transition ${
                  activeCategory === category
                    ? 'bg-cyan-400 text-slate-950 border-cyan-400'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:border-cyan-400'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">Explore sounds</h2>
            <p className="text-sm text-slate-400 mt-1">
              {filteredInstruments.length} results found
            </p>
          </div>
        </div>

        {filteredInstruments.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredInstruments.map((instrument) => {
              const isSelected = selectedInstrument === instrument.id;

              return (
                <button
                  key={instrument.id}
                  onClick={() => handleSelect(instrument)}
                  className={`text-left rounded-2xl p-5 border transition-all ${
                    isSelected
                      ? 'border-cyan-400 bg-cyan-400/10'
                      : 'border-white/10 bg-[#111c2e] hover:border-cyan-400/60 hover:-translate-y-1'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-3xl">
                      {instrument.emoji}
                    </div>

                    {isSelected && (
                      <span className="text-xs text-cyan-300 border border-cyan-400/30 rounded-full px-2 py-1">
                        Selected
                      </span>
                    )}
                  </div>

                  <h3 className="font-semibold mt-5">
                    {instrument.name}
                  </h3>

                  <p className="text-xs text-cyan-400 mt-1">
                    {instrument.category}
                  </p>

                  <p className="text-sm text-slate-400 mt-3 leading-6">
                    {instrument.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {instrument.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] bg-white/5 text-slate-300 px-2 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-xs text-slate-400">
                      Select instrument
                    </span>
                    <Music2 size={17} className="text-cyan-400" />
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 rounded-2xl border border-dashed border-white/10">
            <Music2 size={35} className="mx-auto text-slate-500 mb-4" />
            <h3 className="font-semibold">No instruments found</h3>
            <p className="text-sm text-slate-400 mt-2">
              Try another search or choose a different category.
            </p>
            <button
              onClick={() => {
                setSearch('');
                setActiveCategory('All');
              }}
              className="mt-5 text-cyan-400 text-sm hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}

        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-5">
          <div className="flex items-start gap-3">
            <Sparkles className="text-cyan-400 shrink-0 mt-1" size={20} />
            <div>
              <h3 className="font-semibold">Sound Library Preview</h3>
              <p className="text-sm text-slate-400 mt-1 leading-6">
                This first version provides instrument discovery and selection.
                Real audio samples, playback controls and sound downloads will
                be connected in a later production integration.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
