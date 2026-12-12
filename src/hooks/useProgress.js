import { useCallback, useEffect, useRef, useState } from 'react';
import { loadProgress, saveProgress } from '../lib/progress';

/**
 * React wrapper around the localStorage progress store. Keeps a single
 * progress map in state and persists it on every update.
 *
 * @returns {{
 *   progress: Record<string, import('../lib/progress').ExerciseProgress>,
 *   getStatus: (exerciseId: string) => import('../lib/progress').ExerciseStatus,
 *   getSavedCode: (exerciseId: string) => string | undefined,
 *   setCode: (exerciseId: string, code: string) => void,
 *   setStatus: (exerciseId: string, status: import('../lib/progress').ExerciseStatus) => void,
 * }}
 */
export function useProgress() {
  const [progress, setProgressState] = useState(() => loadProgress());
  const isFirstRender = useRef(true);

  // Persisting is a side effect, so it belongs in an effect watching the
  // state rather than inside the setState updater itself (updaters must
  // stay pure — React can invoke them more than once per update).
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    saveProgress(progress);
  }, [progress]);

  const update = useCallback((exerciseId, patch) => {
    setProgressState((prev) => ({
      ...prev,
      [exerciseId]: {
        status: 'unattempted',
        ...prev[exerciseId],
        ...patch,
      },
    }));
  }, []);

  const getStatus = useCallback(
    (exerciseId) => progress[exerciseId]?.status ?? 'unattempted',
    [progress]
  );

  const getSavedCode = useCallback((exerciseId) => progress[exerciseId]?.code, [progress]);

  const setCode = useCallback(
    (exerciseId, code) => update(exerciseId, { code }),
    [update]
  );

  const setStatus = useCallback(
    (exerciseId, status) =>
      update(exerciseId, { status, lastCheckedAt: new Date().toISOString() }),
    [update]
  );

  return { progress, getStatus, getSavedCode, setCode, setStatus };
}
