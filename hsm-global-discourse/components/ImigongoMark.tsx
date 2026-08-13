/**
 * ImigongoMark
 * ----------------
 * A small square-spiral (volute) mark, the second recurring motif in
 * traditional Imigongo art alongside the triangle frieze. Used as the
 * wordmark's icon.
 */
export default function ImigongoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      role="img"
      aria-label="HSM Global Discourse mark"
    >
      <rect x="1" y="1" width="38" height="38" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="8" y="8" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="15" y="15" width="10" height="10" fill="currentColor" />
      <path
        d="M1 1 H39 M32 8 V32 H8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}
