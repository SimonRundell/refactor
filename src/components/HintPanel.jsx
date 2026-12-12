import { useState } from 'react';

/**
 * Progressive hint reveal plus an optional, explicitly gated reveal of the
 * reference solution. Hint/solution reveal state is local to the panel and
 * resets whenever the exercise changes (the parent remounts this via `key`).
 *
 * @param {Object} props
 * @param {string[]} props.hints
 * @param {string[]} props.principleRefs
 * @param {string} props.referenceSolution
 * @param {(principleId: string) => void} props.onViewPrinciple
 * @returns {JSX.Element}
 */
export default function HintPanel({ hints, principleRefs, referenceSolution, onViewPrinciple }) {
  const [hintsShown, setHintsShown] = useState(0);
  const [solutionShown, setSolutionShown] = useState(false);

  return (
    <div className="hint-panel">
      <div className="hint-panel__section">
        <h3 className="hint-panel__heading">Relevant principles</h3>
        <div className="hint-panel__chips">
          {principleRefs.map((id) => (
            <button
              type="button"
              key={id}
              className="chip"
              onClick={() => onViewPrinciple(id)}
            >
              {id.replace(/-/g, ' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="hint-panel__section">
        <h3 className="hint-panel__heading">Hints</h3>
        <ol className="hint-panel__list">
          {hints.slice(0, hintsShown).map((hint, index) => (
            <li key={index}>{hint}</li>
          ))}
        </ol>
        {hintsShown < hints.length ? (
          <button type="button" className="btn btn--secondary" onClick={() => setHintsShown((n) => n + 1)}>
            {hintsShown === 0 ? 'Show a hint' : 'Show the next hint'}
          </button>
        ) : (
          <p className="hint-panel__note">That is every hint for this exercise.</p>
        )}
      </div>

      <div className="hint-panel__section">
        <h3 className="hint-panel__heading">Reference solution</h3>
        {solutionShown ? (
          <pre className="code-block">
            <code>{referenceSolution}</code>
          </pre>
        ) : (
          <button type="button" className="btn btn--danger-outline" onClick={() => setSolutionShown(true)}>
            Reveal the model answer
          </button>
        )}
      </div>
    </div>
  );
}
