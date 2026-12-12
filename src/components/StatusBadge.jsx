/**
 * Small high-contrast badge showing an exercise's progress status.
 * Uses text + shape (not colour alone) so status is readable without
 * relying on colour perception.
 *
 * @param {Object} props
 * @param {'unattempted' | 'attempted' | 'passed'} props.status
 * @returns {JSX.Element}
 */
export default function StatusBadge({ status }) {
  const label = status === 'passed' ? 'Passed' : status === 'attempted' ? 'In progress' : 'Not started';
  return <span className={`status-badge status-badge--${status}`}>{label}</span>;
}
