/** Rough painted loops behind the hero. Decorative only. */
const LOOP =
  "M-60 640 C 120 420, 300 160, 470 190 S 560 520, 390 560 S 250 330, 520 180 S 960 40, 1010 260 S 800 600, 700 450 S 860 120, 1180 150 S 1500 420, 1380 560 S 1180 520, 1290 330 S 1520 110, 1680 60";

const BrushLoops = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 1600 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
    <defs>
      <filter id="brush-edge" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.014 0.03" numOctaves="3" seed="7" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="22" />
      </filter>
    </defs>
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#brush-edge)">
      <path d={LOOP} stroke="#b57fe8" strokeWidth="92" />
      <path d={LOOP} stroke="#cda4f5" strokeWidth="46" strokeDasharray="420 60 180 90" transform="translate(-10 -12)" />
      <path d={LOOP} stroke="#8f58c9" strokeWidth="7" strokeDasharray="260 120 90 200" transform="translate(18 20)" />
      <path d={LOOP} stroke="#3b1a54" strokeWidth="4" strokeDasharray="190 260 60 140" transform="translate(-22 14)" />
    </g>
  </svg>
);

export default BrushLoops;
