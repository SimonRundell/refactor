/**
 * Landing page shown before a student starts the exercise ladder. Explains
 * what refactoring practice involves here, how the workbench is used, and
 * what finishing the ladder is meant to leave them able to do.
 *
 * @param {Object} props
 * @param {boolean} props.hasProgress whether the student has attempted anything yet
 * @param {() => void} props.onStart go to the practice view
 * @returns {JSX.Element}
 */
export default function HomePage({ hasProgress, onStart }) {
  return (
    <article className="home-page">
      <div className="home-page__intro">
        <h1>Python Refactoring Workbench</h1>
        <p>
          Refactoring is changing how code is written without changing what it does. Every exercise on this
          site gives you a program that already works, but is written badly — unclear names, repeated logic,
          tangled conditions. Your job is to rewrite it so it reads well, while it keeps producing exactly
          the same output.
        </p>
        <p>
          The exercises get harder as you go, but they are not sorted by course or qualification — work
          through them in order, or jump around if an earlier one looks too easy or a later one catches your
          eye.
        </p>
        <button type="button" className="btn home-page__cta" onClick={onStart}>
          {hasProgress ? 'Continue practising' : 'Start the first exercise'}
        </button>
      </div>

      <section className="home-page__card">
        <h2>How each exercise works</h2>
        <ol>
          <li>Read the task and the description of what's wrong with the starter code — that's the "smell" you're fixing.</li>
          <li>Edit the code directly in the editor. The starter code always runs; you're improving it, not starting from nothing.</li>
          <li>Click <strong>Run</strong> to see what your version prints, using one of the exercise's sample inputs.</li>
          <li>Click <strong>Check my solution</strong> to compare your output against the correct answer for every test case.</li>
          <li>Stuck? Open a hint, or follow a "relevant principles" link to read why the smell matters.</li>
        </ol>
      </section>

      <section className="home-page__card">
        <h2>What a pass means</h2>
        <p>
          "Check my solution" never looks at how you wrote the code — only what it prints. A pass means your
          version behaves identically to the model answer for every test case it was given. That is the whole
          definition of a correct refactor: the behaviour doesn't change, only the structure does.
        </p>
      </section>

      <section className="home-page__card">
        <h2>What you should be able to do by the end</h2>
        <ul>
          <li>Spot and name common code smells: poor naming, magic numbers, duplicated logic, deep nesting.</li>
          <li>Pull repeated or tangled logic out into functions with a single clear job.</li>
          <li>Choose a data structure (list, dictionary, class) that fits the data instead of fighting it.</li>
          <li>Separate the part of a program that calculates something from the part that reads input and prints output.</li>
          <li>Explain, in your own words, why a piece of code is hard to read — not just that it "looks messy".</li>
        </ul>
      </section>
    </article>
  );
}
