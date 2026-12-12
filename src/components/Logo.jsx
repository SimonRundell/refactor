/**
 * The app's brand mark: a bold flat "code bracket" glyph, no gradients or
 * drop shadow, matching the blocky high-contrast design brief. Same shape
 * as public/favicon.svg, reused here so the mark isn't confined to the
 * browser tab.
 *
 * @param {Object} props
 * @param {number} [props.size=40]
 * @returns {JSX.Element}
 */
export default function Logo({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 128 128"
      role="img"
      aria-label="Python Refactoring Workbench logo"
    >
      <rect x="2" y="2" width="124" height="124" rx="22" fill="#1f5fbf" stroke="#1d1f23" strokeWidth="4" />
      <path
        d="M54,32 L24,64 L54,96"
        fill="none"
        stroke="#ffffff"
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M74,32 L104,64 L74,96"
        fill="none"
        stroke="#ffffff"
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="86" y="86" width="20" height="20" rx="5" fill="#e07a1f" stroke="#1d1f23" strokeWidth="3" />
    </svg>
  );
}
