/** Giant interlocking rings behind the hero. Decorative only. */
const Rings = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
    <g fill="none" stroke="#d9bbfb" strokeWidth="112">
      <circle cx="250" cy="560" r="330" />
      <circle cx="760" cy="120" r="330" opacity="0.7" />
      <circle cx="1240" cy="600" r="330" />
    </g>
  </svg>
);

export default Rings;
