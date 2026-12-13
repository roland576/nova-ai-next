
'use client';

import React, { useRef, useState } from 'react';
import type { ChangeEvent, DragEvent } from 'react';
import type { MovieMedia } from '../types/movie';

interface MediaUploadsProps {
  files: MovieMedia[];
  onFilesChange: (files: MovieMedia[]) => void;
}

const uploadCategories = [
  {
    id: 'images',
    title: 'Images & Photographs',
    icon: '🖼️',
    description: 'Upload pictures, character references and visual inspiration.',
    accept: 'image/*',
  },
  {
    id: 'videos',
    title: 'Video Clips',
    icon: '🎬',
    description: 'Upload video footage and additional movie clips.',
    accept: 'video/*',
  },
  {
    id: 'audio',
    title: 'Music & Audio',
    icon: '🎵',
    description: 'Upload music, narration and sound effects.',
    accept: 'audio/*',
  },
  {
    id: 'documents',
    title: 'Scripts & Documents',
    icon: '📄',
    description: 'Upload scripts, storyboards and documents.',
    accept: '.pdf,.doc,.docx,.txt',
  },
  {
    id: 'characters',
    title: 'Character References',
    icon: '👤',
    description: 'Upload fictional character reference images.',
    accept: 'image/*',
  },
  {
    id: 'backgrounds',
    title: 'Background Assets',
    icon: '🌄',
    description: 'Upload scenery and environment images.',
    accept: 'image/*',
  },
  {
    id: 'other',
    title: 'Other Assets',
    icon: '📦',
    description: 'Upload other production files.',
    accept: '*/*',
  },
];

export default function MediaUploads({
  files,
  onFilesChange,
}: MediaUploadsProps) {
  const [activeCategory, setActiveCategory] = useState('images');
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const currentCategory = uploadCategories.find(
    (category) => category.id === activeCategory
  )!;

  const addFiles = (newFiles: FileList | File[]) => {
    const additions: MovieMedia[] = Array.from(newFiles).map((file) => ({
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name: file.name,
      category: activeCategory,
      fileType: file.type || 'application/octet-stream',
      fileSize: file.size,
    }));

    onFilesChange([...files, ...additions]);
  };

  const removeFile = (id: string) => {
    onFilesChange(files.filter((item) => item.id !== id));
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    addFiles(event.dataTransfer.files);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      addFiles(event.target.files);
    }
    event.target.value = '';
  };

  const categoryFiles = files.filter(
    (item) => item.category === activeCategory
  );

  const totalSize = files.reduce(
    (total, item) => total + item.fileSize,
    0
  );

  return (
    <section className="w-full space-y-6 rounded-2xl border border-white/10 bg-[#101a2b] p-5 text-white">

      <div>
        <h2 className="text-xl font-bold">Movie Media Uploads</h2>
        <p className="mt-2 text-sm text-slate-400">
          Add your images, videos, audio, scripts and other production assets.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {uploadCategories.map((category) => {
          const selected = activeCategory === category.id;
          const count = files.filter(
            (item) => item.category === category.id
          ).length;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={`rounded-xl border p-3 text-left transition ${
                selected
                  ? 'border-cyan-400 bg-cyan-400/10'
                  : 'border-white/10 bg-[#0b1220] hover:border-cyan-400/50'
              }`}
            >
              <span className="text-2xl">{category.icon}</span>
              <p className="mt-2 text-xs font-semibold">
                {category.title}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {count} file{count === 1 ? '' : 's'}
              </p>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-white/10 bg-[#0b1220] p-4">
        <h3 className="font-semibold">{currentCategory.title}</h3>

        <p className="mt-1 text-xs text-slate-400">
          {currentCategory.description}
        </p>

        <div
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`mt-4 rounded-xl border-2 border-dashed p-6 text-center transition ${
            dragging
              ? 'border-cyan-400 bg-cyan-400/10'
              : 'border-white/20'
          }`}
        >
          <div className="text-4xl">{currentCategory.icon}</div>

          <p className="mt-3 text-sm font-semibold">
            Drop your files here
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Or choose files from your device.
          </p>

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-4 rounded-lg bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950"
          >
            Choose Files
          </button>

          <input
            ref={inputRef}
            type="file"
            accept={currentCategory.accept}
            multiple
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Uploaded Files</h3>
          <span className="text-xs text-slate-400">
            {categoryFiles.length} in this category
          </span>
        </div>

        {categoryFiles.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-[#0b1220] p-6 text-center">
            <p className="text-sm text-slate-400">
              No files selected in this category yet.
            </p>
          </div>
        ) : (
          categoryFiles.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0b1220] p-3"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">
                  {item.name}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {formatSize(item.fileSize)} · {item.fileType}
                </p>
              </div>

              <button
                type="button"
                onClick={() => removeFile(item.id)}
                aria-label={`Remove ${item.name}`}
                className="shrink-0 rounded-lg border border-red-400/20 px-3 py-2 text-xs text-red-300 hover:bg-red-400/10"
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>

      <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
        <h3 className="font-semibold text-cyan-300">
          Project Upload Summary
        </h3>

        <p className="mt-2 text-sm text-slate-400">
          Total selected files: {files.length}
        </p>

        <p className="mt-1 text-sm text-slate-400">
          Total size: {formatSize(totalSize)}
        </p>
      </div>

      <p className="text-xs leading-5 text-slate-500">
        File metadata is now compatible with the central Movie Studio project.
        Actual file storage, upload progress and cloud processing still require
        backend integration.
      </p>

    </section>
  );
}
