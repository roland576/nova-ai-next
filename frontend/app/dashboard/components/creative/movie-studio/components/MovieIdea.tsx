
'use client';

interface MovieIdeaProps {
  title: string;
  prompt: string;
  onTitleChange: (value: string) => void;
  onPromptChange: (value: string) => void;
}

export default function MovieIdea({
  title,
  prompt,
  onTitleChange,
  onPromptChange,
}: MovieIdeaProps) {
  return (
    <section className="w-full space-y-5 rounded-2xl border border-white/10 bg-[#101a2b] p-5 text-white">
      <div>
        <h2 className="text-xl font-bold">
          Describe Your Movie
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Describe your idea and let NOVA help organise it
          into a complete movie project.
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
          maxLength={100}
          className="w-full rounded-xl border border-white/10 bg-[#0b1220] p-4 text-sm text-white outline-none transition focus:border-cyan-400"
        />

        <p className="mt-1 text-right text-xs text-slate-500">
          {title.length}/100
        </p>
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold">
          Movie Story and Description
        </label>

        <textarea
          value={prompt}
          onChange={(event) => onPromptChange(event.target.value)}
          placeholder="Describe the story, characters, events, locations, visual ideas and message of your movie..."
          rows={8}
          maxLength={5000}
          className="w-full resize-y rounded-xl border border-white/10 bg-[#0b1220] p-4 text-sm text-white outline-none transition focus:border-cyan-400"
        />

        <div className="mt-2 flex justify-between gap-3 text-xs text-slate-500">
          <span>
            You can return and edit your idea at any time.
          </span>
          <span className="shrink-0">
            {prompt.length}/5000
          </span>
        </div>
      </div>
    </section>
  );
}
