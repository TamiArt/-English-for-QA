import { useEffect, useState } from 'react';
import { activeStreak, finishLesson, parseProgress, progressKey } from '../lib/progress';
import { readStorage, writeStorage } from '../lib/storage';

// The component owning this hook is keyed by the selected local profile.
export const useProgress = (email = '') => {
  const storageKey = progressKey(email);
  const [progress, setProgress] = useState(() => parseProgress(readStorage(storageKey)));
  const [storageAvailable, setStorageAvailable] = useState(true);

  useEffect(() => {
    setStorageAvailable(writeStorage(storageKey, JSON.stringify(progress)));
  }, [progress, storageKey]);

  const completeLesson = (lessonId: number) =>
    setProgress((current) => finishLesson(current, lessonId));

  return {
    progress: { ...progress, streak: activeStreak(progress) },
    completeLesson,
    storageAvailable,
  };
};
