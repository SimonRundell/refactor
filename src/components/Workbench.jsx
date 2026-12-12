import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import OutputPanel from './OutputPanel';
import HintPanel from './HintPanel';
import { runPython } from '../lib/pyodideRunner';
import { checkExercise } from '../lib/checker';

// Monaco is a large editor engine, so it's split into its own chunk and
// only fetched once a student actually opens the practice workbench.
const CodeEditor = lazy(() => import('./CodeEditor'));

/**
 * The practice workbench for a single exercise: instructions, editor,
 * run/check controls, and output. Owns the student's in-progress code and
 * the results of the last run or check.
 *
 * @param {Object} props
 * @param {import('../data/exercises').Exercise} props.exercise
 * @param {any | null} props.pyodide
 * @param {string} props.pyodideStatus
 * @param {string | null} props.pyodideError
 * @param {string | undefined} props.savedCode
 * @param {(code: string) => void} props.onCodeChange
 * @param {(status: 'attempted' | 'passed') => void} props.onStatusChange
 * @param {(principleId: string) => void} props.onViewPrinciple
 * @returns {JSX.Element}
 */
export default function Workbench({
  exercise,
  pyodide,
  pyodideStatus,
  pyodideError,
  savedCode,
  onCodeChange,
  onStatusChange,
  onViewPrinciple,
}) {
  const [code, setCode] = useState(savedCode ?? exercise.starterCode);
  const [outputTab, setOutputTab] = useState('console');
  const [consoleOutput, setConsoleOutput] = useState(null);
  const [checkResult, setCheckResult] = useState(null);
  const [selectedCaseIndex, setSelectedCaseIndex] = useState(0);
  const [isBusy, setIsBusy] = useState(false);

  // No effect is needed to reset state when the exercise changes: App.jsx
  // mounts a fresh Workbench per exercise via `key={exercise.id}`, so the
  // useState initializers above already run again with the new exercise.

  // Debounce saving to localStorage so every keystroke doesn't trigger a write.
  useEffect(() => {
    const timeout = setTimeout(() => onCodeChange(code), 500);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]);

  const hasInputs = useMemo(
    () => exercise.testCases.some((testCase) => testCase.stdin.length > 0),
    [exercise]
  );

  const isReady = Boolean(pyodide) && !isBusy;

  async function handleRun() {
    if (!pyodide) return;
    setIsBusy(true);
    setOutputTab('console');
    try {
      const testCase = exercise.testCases[selectedCaseIndex] ?? exercise.testCases[0];
      const result = await runPython(pyodide, code, testCase.stdin);
      setConsoleOutput(result);
    } finally {
      setIsBusy(false);
    }
  }

  async function handleCheck() {
    if (!pyodide) return;
    setIsBusy(true);
    setOutputTab('results');
    try {
      const result = await checkExercise(pyodide, exercise, code);
      setCheckResult(result);
      onStatusChange(result.allPassed ? 'passed' : 'attempted');
    } finally {
      setIsBusy(false);
    }
  }

  function handleReset() {
    setCode(exercise.starterCode);
    setConsoleOutput(null);
    setCheckResult(null);
  }

  return (
    <div className="workbench">
      <div className="workbench__instructions">
        <div className="workbench__heading-row">
          <h2 className="workbench__title">{exercise.title}</h2>
          <span className="workbench__smell">{exercise.smell}</span>
        </div>
        <p className="workbench__summary">{exercise.summary}</p>
        <p className="workbench__task">
          <strong>Task:</strong> {exercise.task}
        </p>
      </div>

      {pyodideError ? (
        <p className="banner banner--error">{pyodideError}</p>
      ) : !pyodide ? (
        <p className="banner banner--info">{pyodideStatus}</p>
      ) : null}

      <div className="workbench__main">
        <div className="workbench__editor-column">
          <Suspense fallback={<p className="banner banner--info">Loading the code editor…</p>}>
            <CodeEditor value={code} onChange={setCode} />
          </Suspense>
          <p className="workbench__editor-hint">
            Keyboard tip: Tab indents code inside the editor. Press <kbd>Ctrl</kbd>+<kbd>M</kbd> (
            <kbd>Cmd</kbd>+<kbd>M</kbd> on Mac) to switch Tab back to moving focus out to the buttons below.
          </p>

          <div className="workbench__controls">
            {hasInputs ? (
              <label className="workbench__case-select">
                Test case for Run
                <select
                  value={selectedCaseIndex}
                  onChange={(event) => setSelectedCaseIndex(Number(event.target.value))}
                >
                  {exercise.testCases.map((testCase, index) => (
                    <option value={index} key={index}>
                      {testCase.label}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            <div className="workbench__buttons">
              <button type="button" className="btn btn--secondary" onClick={handleReset}>
                Reset to starter code
              </button>
              <button type="button" className="btn btn--outline" onClick={handleRun} disabled={!isReady}>
                Run
              </button>
              <button type="button" className="btn btn--primary" onClick={handleCheck} disabled={!isReady}>
                Check my solution
              </button>
            </div>
          </div>

          <OutputPanel
            activeTab={outputTab}
            onTabChange={setOutputTab}
            consoleOutput={consoleOutput}
            checkResult={checkResult}
          />
        </div>

        <HintPanel
          key={exercise.id}
          hints={exercise.hints}
          principleRefs={exercise.principleRefs}
          referenceSolution={exercise.referenceSolution}
          onViewPrinciple={onViewPrinciple}
        />
      </div>
    </div>
  );
}
