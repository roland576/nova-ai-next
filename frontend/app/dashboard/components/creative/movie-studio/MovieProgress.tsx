
'use client';

import React from 'react';

interface MovieProgressProps {
  currentStep: number;
  steps: string[];
  onStepChange: (step: number) => void;
}

export default function MovieProgress({
  currentStep,
  steps,
  onStepChange,
}: MovieProgressProps) {
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <section className="w-full rounded-2xl border border-white/10 bg-[#101a2b] p-4 text-white">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">Movie production progress</p>
          <p className="mt-1 text-xs text-slate-400">
            Step {currentStep + 1} of {steps.length}
          </p>
        </div>

        <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
          {Math.round(progress)}%
        </span>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-700">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9">
        {steps.map((step, index) => {
          const active = index === currentStep;
          const completed = index < currentStep;

          return (
            <button
              key={step}
              type="button"
              onClick={() => {
                if (index <= currentStep) onStepChange(index);
              }}
              disabled={index > currentStep}
              className={`min-w-0 rounded-xl border p-2 text-left transition ${
                active
                  ? 'border-cyan-400 bg-cyan-400/10 text-cyan-300'
                  : completed
                  ? 'border-blue-400/30 bg-blue-400/5 text-blue-200 hover:bg-blue-400/10'
                  : 'border-white/5 bg-white/[0.02] text-slate-500'
              }`}
            >
              <span className="block text-xs font-bold">
                {completed ? '✓' : `0${index + 1}`}
              </span>
              <span className="mt-1 block break-words text-[10px] leading-tight sm:text-xs">
                {step}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
