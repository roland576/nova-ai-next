
'use client';

import { useCallback, useMemo, useState } from 'react';

export const MOVIE_STEPS = [
  'Movie Idea',
  'Movie Category',
  'Actors & Characters',
  'Scene Templates',
  'Music & Sound',
  'Movie Settings',
  'Upload Files',
  'Production & Editing',
  'Preview & Export',
];

export default function useMovieProgress(initialStep = 1) {
  const [currentStep, setCurrentStep] = useState(() => {
    return Math.min(Math.max(initialStep, 1), MOVIE_STEPS.length);
  });

  const totalSteps = MOVIE_STEPS.length;

  const progress = useMemo(() => {
    return Math.round((currentStep / totalSteps) * 100);
  }, [currentStep, totalSteps]);

  const canGoBack = currentStep > 1;
  const canContinue = currentStep < totalSteps;

  const goToStep = useCallback((step: number) => {
    const validStep = Math.min(
      Math.max(Math.floor(step), 1),
      totalSteps
    );

    setCurrentStep(validStep);
  }, [totalSteps]);

  const nextStep = useCallback(() => {
    setCurrentStep((previous) =>
      Math.min(previous + 1, totalSteps)
    );
  }, [totalSteps]);

  const previousStep = useCallback(() => {
    setCurrentStep((previous) =>
      Math.max(previous - 1, 1)
    );
  }, []);

  const resetProgress = useCallback(() => {
    setCurrentStep(1);
  }, []);

  return {
    currentStep,
    totalSteps,
    steps: MOVIE_STEPS,
    progress,
    canGoBack,
    canContinue,
    goToStep,
    nextStep,
    previousStep,
    resetProgress,
  };
}
