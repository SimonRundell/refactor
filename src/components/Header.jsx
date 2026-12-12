import Logo from './Logo';

/**
 * Top app bar with the brand mark, title and the main view tabs.
 *
 * @param {Object} props
 * @param {'home' | 'practice' | 'principles'} props.activeView
 * @param {(view: 'home' | 'practice' | 'principles') => void} props.onViewChange
 * @returns {JSX.Element}
 */
export default function Header({ activeView, onViewChange }) {
  const views = [
    { id: 'home', label: 'Home' },
    { id: 'practice', label: 'Practice' },
    { id: 'principles', label: 'Principles' },
  ];

  return (
    <header className="app-header">
      <div className="app-header__brand">
        <Logo size={40} />
        <h1 className="app-header__title">Python Refactoring Workbench</h1>
      </div>
      <nav className="app-header__tabs" aria-label="Main sections">
        {views.map((view) => (
          <button
            key={view.id}
            type="button"
            className={`app-header__tab${activeView === view.id ? ' app-header__tab--active' : ''}`}
            onClick={() => onViewChange(view.id)}
            aria-current={activeView === view.id ? 'true' : undefined}
          >
            {view.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
