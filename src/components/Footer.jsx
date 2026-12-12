/**
 * App footer with the Creative Commons licence notice.
 * @returns {JSX.Element}
 */
export default function Footer() {
  return (
    <footer className="app-footer">
      <img src="/CC_BY_NC_SA.png" alt="Creative Commons Attribution-NonCommercial-ShareAlike 4.0 licence" />
      <p>
        Released under CC BY-NC-SA 4.0 — share and adapt with credit, non-commercial use only, adaptations
        carry the same licence.{' '}
        <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noreferrer">
          Full terms
        </a>
      </p>
    </footer>
  );
}
