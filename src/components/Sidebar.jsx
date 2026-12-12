import { orderedExercises } from '../data/exercises';
import StatusBadge from './StatusBadge';

/**
 * Flat exercise ladder navigation, easiest to hardest, with a status badge
 * per exercise sourced from the student's saved progress. Exercises are
 * not grouped by qualification level — everyone works through the same
 * ladder regardless of the course they're on.
 *
 * @param {Object} props
 * @param {string | null} props.selectedId
 * @param {(id: string) => void} props.onSelect
 * @param {(exerciseId: string) => 'unattempted' | 'attempted' | 'passed'} props.getStatus
 * @returns {JSX.Element}
 */
export default function Sidebar({ selectedId, onSelect, getStatus }) {
  return (
    <nav className="sidebar" aria-label="Exercise ladder">
      <h2 className="sidebar__heading">Exercise ladder</h2>
      <p className="sidebar__subheading">Easiest first. Work through them in order, or jump to any of them.</p>
      <ul className="sidebar__list">
        {orderedExercises().map((exercise) => {
          const isSelected = exercise.id === selectedId;
          return (
            <li key={exercise.id}>
              <button
                type="button"
                className={`sidebar__item${isSelected ? ' sidebar__item--active' : ''}`}
                onClick={() => onSelect(exercise.id)}
                aria-current={isSelected ? 'true' : undefined}
              >
                <span className="sidebar__item-order">{exercise.order}</span>
                <span className="sidebar__item-title">{exercise.title}</span>
                <StatusBadge status={getStatus(exercise.id)} />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
