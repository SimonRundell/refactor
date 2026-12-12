import { useEffect, useRef } from 'react';
import { principlesIntro, workflow, principles } from '../data/principles';

/**
 * Standalone lesson page covering refactoring theory. Each principle
 * section carries an id so exercise hints can link straight to it.
 *
 * @param {Object} props
 * @param {string | null} props.scrollToId a principle id to scroll into view on mount/update
 * @returns {JSX.Element}
 */
export default function PrinciplesPage({ scrollToId }) {
  const sectionRefs = useRef({});

  useEffect(() => {
    if (scrollToId && sectionRefs.current[scrollToId]) {
      sectionRefs.current[scrollToId].scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [scrollToId]);

  return (
    <article className="principles-page">
      <h1>{principlesIntro.title}</h1>
      {principlesIntro.intro.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}

      <section className="principles-page__workflow">
        <h2>{workflow.title}</h2>
        <ol>
          {workflow.steps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </section>

      <div className="principles-page__sections">
        {principles.map((section) => (
          <section
            id={`principle-${section.id}`}
            key={section.id}
            ref={(el) => {
              sectionRefs.current[section.id] = el;
            }}
            className={`principle-card${scrollToId === section.id ? ' principle-card--highlighted' : ''}`}
          >
            <h2>{section.title}</h2>
            {section.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            {section.example ? (
              <div className="principle-card__example">
                <div>
                  <h3>Before</h3>
                  <pre className="code-block">
                    <code>{section.example.before}</code>
                  </pre>
                </div>
                <div>
                  <h3>After</h3>
                  <pre className="code-block">
                    <code>{section.example.after}</code>
                  </pre>
                </div>
              </div>
            ) : null}
          </section>
        ))}
      </div>
    </article>
  );
}
