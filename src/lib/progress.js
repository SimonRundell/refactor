/**
 * Reads and writes student progress to localStorage. Progress is kept
 * entirely client-side — there is no backend for this teaching aid.
 */

const STORAGE_KEY = 'refactor-workbench-progress-v1';

/** @typedef {'unattempted' | 'attempted' | 'passed'} ExerciseStatus */

/**
 * @typedef {Object} ExerciseProgress
 * @property {ExerciseStatus} status
 * @property {string} [code] the student's last saved code for this exercise
 * @property {string} [lastCheckedAt] ISO timestamp of the last check
 */

/**
 * @returns {Record<string, ExerciseProgress>}
 */
export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/**
 * @param {Record<string, ExerciseProgress>} progress
 */
export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // localStorage can be unavailable (private browsing, quota) — progress
    // just won't persist across reloads in that case, which is a safe
    // fallback for a teaching aid.
  }
}

/**
 * Clears all saved progress.
 */
export function clearProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // see saveProgress
  }
}
