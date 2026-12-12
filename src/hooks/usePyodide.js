import { useEffect, useRef, useState } from 'react';
import { loadPyodideRuntime } from '../lib/pyodideRunner';

/**
 * Loads the Pyodide runtime once on mount and exposes its readiness state.
 * The underlying runtime is cached module-wide, so remounting this hook
 * (e.g. navigating away and back) does not reload Pyodide a second time.
 *
 * @returns {{ pyodide: any | null, status: string, error: string | null }}
 */
export function usePyodide() {
  const [pyodide, setPyodide] = useState(null);
  const [status, setStatus] = useState('Starting…');
  const [error, setError] = useState(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;

    loadPyodideRuntime(setStatus)
      .then(setPyodide)
      .catch((err) => setError(err.message ?? String(err)));
  }, []);

  return { pyodide, status, error };
}
