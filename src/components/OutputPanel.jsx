import TestResultItem from './TestResultItem';

const TAB_ORDER = ['console', 'results'];

/**
 * Shows either free-run console output or a full test-case breakdown from
 * "Check my solution", switched by tab.
 *
 * @param {Object} props
 * @param {'console' | 'results'} props.activeTab
 * @param {(tab: 'console' | 'results') => void} props.onTabChange
 * @param {{ stdout: string, error: string | null } | null} props.consoleOutput
 * @param {{ allPassed: boolean, results: import('../lib/checker').CaseResult[] } | null} props.checkResult
 * @returns {JSX.Element}
 */
export default function OutputPanel({ activeTab, onTabChange, consoleOutput, checkResult }) {
  /**
   * Arrow-key navigation between tabs, per the WAI-ARIA tabs pattern:
   * Left/Right moves focus and activates the neighbouring tab.
   * @param {React.KeyboardEvent} event
   */
  function handleTabListKeyDown(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const currentIndex = TAB_ORDER.indexOf(activeTab);
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextTab = TAB_ORDER[(currentIndex + delta + TAB_ORDER.length) % TAB_ORDER.length];
    onTabChange(nextTab);
    requestAnimationFrame(() => {
      document.getElementById(`output-tab-${nextTab}`)?.focus();
    });
  }

  return (
    <div className="output-panel">
      <div className="output-panel__tabs" role="tablist" onKeyDown={handleTabListKeyDown}>
        <button
          type="button"
          id="output-tab-console"
          role="tab"
          aria-selected={activeTab === 'console'}
          aria-controls="output-panel-body"
          tabIndex={activeTab === 'console' ? 0 : -1}
          className={`output-panel__tab${activeTab === 'console' ? ' output-panel__tab--active' : ''}`}
          onClick={() => onTabChange('console')}
        >
          Console
        </button>
        <button
          type="button"
          id="output-tab-results"
          role="tab"
          aria-selected={activeTab === 'results'}
          aria-controls="output-panel-body"
          tabIndex={activeTab === 'results' ? 0 : -1}
          className={`output-panel__tab${activeTab === 'results' ? ' output-panel__tab--active' : ''}`}
          onClick={() => onTabChange('results')}
        >
          Test results
          {checkResult ? (
            <span className={`output-panel__tab-flag output-panel__tab-flag--${checkResult.allPassed ? 'pass' : 'fail'}`}>
              {checkResult.allPassed ? 'All passed' : 'Needs work'}
            </span>
          ) : null}
        </button>
      </div>

      <div
        className="output-panel__body"
        id="output-panel-body"
        role="tabpanel"
        aria-labelledby={activeTab === 'console' ? 'output-tab-console' : 'output-tab-results'}
      >
        {activeTab === 'console' ? (
          <ConsoleView consoleOutput={consoleOutput} />
        ) : (
          <ResultsView checkResult={checkResult} />
        )}
      </div>
    </div>
  );
}

/**
 * @param {Object} props
 * @param {{ stdout: string, error: string | null } | null} props.consoleOutput
 * @returns {JSX.Element}
 */
function ConsoleView({ consoleOutput }) {
  if (!consoleOutput) {
    return <p className="output-panel__placeholder">Run your code to see its output here.</p>;
  }
  return (
    <div>
      <pre className="code-block code-block--output">
        <code>{consoleOutput.stdout || '(no output printed)'}</code>
      </pre>
      {consoleOutput.error ? (
        <pre className="code-block code-block--error">
          <code>{consoleOutput.error}</code>
        </pre>
      ) : null}
    </div>
  );
}

/**
 * @param {Object} props
 * @param {{ allPassed: boolean, results: import('../lib/checker').CaseResult[] } | null} props.checkResult
 * @returns {JSX.Element}
 */
function ResultsView({ checkResult }) {
  if (!checkResult) {
    return <p className="output-panel__placeholder">Click “Check my solution” to run every test case.</p>;
  }
  return (
    <ul className="test-results">
      {checkResult.results.map((result, index) => (
        <TestResultItem result={result} key={`${index}-${result.label}`} />
      ))}
    </ul>
  );
}
