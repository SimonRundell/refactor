/**
 * A single test case's pass/fail row within the Check results list, with
 * an expected-vs-actual diff shown only when it failed.
 *
 * @param {Object} props
 * @param {import('../lib/checker').CaseResult} props.result
 * @returns {JSX.Element}
 */
export default function TestResultItem({ result }) {
  return (
    <li className={`test-results__item test-results__item--${result.passed ? 'pass' : 'fail'}`}>
      <div className="test-results__header">
        <span className="test-results__status">{result.passed ? 'Pass' : 'Fail'}</span>
        <span className="test-results__label">{result.label}</span>
      </div>
      {result.stdin.length > 0 ? (
        <p className="test-results__stdin">Input: {result.stdin.join(', ')}</p>
      ) : null}
      {!result.passed ? <TestResultDiff result={result} /> : null}
    </li>
  );
}

/**
 * @param {Object} props
 * @param {import('../lib/checker').CaseResult} props.result
 * @returns {JSX.Element}
 */
function TestResultDiff({ result }) {
  return (
    <div className="test-results__diff">
      <div>
        <h4>Expected output</h4>
        <pre className="code-block code-block--output">
          <code>{result.expected}</code>
        </pre>
      </div>
      <div>
        <h4>Your output</h4>
        <pre className="code-block code-block--output">
          <code>{result.actual}</code>
        </pre>
      </div>
      {result.error ? (
        <div>
          <h4>Error</h4>
          <pre className="code-block code-block--error">
            <code>{result.error}</code>
          </pre>
        </div>
      ) : null}
    </div>
  );
}
