
'use client';

import React from 'react';

interface MovieIdeaProps {
  title: string;
  idea: string;
  onTitleChange: (value: string) => void;
  onIdeaChange: (value: string) => void;
}

export default function MovieIdea({
  title,
  idea,
  onTitleChange,
  onIdeaChange,
}: MovieIdeaProps) {
  return (
    <section className="w-full space-y-5 rounded-2xl border border-white/10 bg-[#101a2b] p-5 text-white">
      <div>
        <h2 className="text-xl font-bold">Describe Your Movie</h2>
        <p className="mt-2 text-sm text-slate-400">
          Start with your imagination. NOVA will help you develop your idea
          into a movie.
        </p>
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold">
          Movie Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(event) => onTitleChange(event.target.value)}
          placeholder="Enter your movie title..."
          className="w-full rounded-xl border border-white/10 bg-[#0b1220] p-4 text-sm text-white outline-none transition focus:border-cyan-400"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold">
          Story Description
        </label>
        <textarea
          value={idea}
          onChange={(event) => onIdeaChange(event.target.value)}
          placeholder="Describe the story, characters, events and message of your movie..."
          rows={7}
          className="w-full resize-y rounded-xl border border-white/10 bg-[#0b1220] p-4 text-sm text-white outline-none transition focus:border-cyan-400"
        />
        <p className="mt-2 text-xs text-slate-500">
          You can develop and edit your story as you move through production.
        </p>
      </div>
    </section>
  );
}
