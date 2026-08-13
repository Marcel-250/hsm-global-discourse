/**
 * ImigongoFrieze
 * ----------------
 * A procedurally generated band of triangular spikes, inspired by the
 * geometric registers found in traditional Rwandan Imigongo art: rows of
 * bold black/white triangles, alternating fill, running full-width.
 *
 * This is the site's signature element — reused as a hero backdrop,
 * a section divider, and (scaled down) in the nav mark. It is generated
 * from real triangle geometry, not a stock texture.
 */

type ImigongoFriezeProps = {
  tiles?: number;
  height?: number;
  inverted?: boolean; // swap which triangles are filled
  className?: string;
};

export default function ImigongoFrieze({
  tiles = 24,
  height = 64,
  inverted = false,
  className = "",
}: ImigongoFriezeProps) {
  const tileWidth = 100 / tiles;
  const fillA = inverted ? "var(--frieze-bg, #FAF9F5)" : "var(--frieze-fg, #0B0B0A)";
  const fillB = inverted ? "var(--frieze-fg, #0B0B0A)" : "var(--frieze-bg, #FAF9F5)";

  const triangles = Array.from({ length: tiles }, (_, i) => {
    const x = i * tileWidth;
    const up = i % 2 === 0;
    const points = up
      ? `${x},${height} ${x + tileWidth / 2},0 ${x + tileWidth},${height}`
      : `${x},0 ${x + tileWidth / 2},${height} ${x + tileWidth},0`;
    return (
      <polygon
        key={i}
        points={points}
        fill={i % 2 === 0 ? fillA : fillB}
        stroke="var(--frieze-fg, #0B0B0A)"
        strokeWidth={0.75}
      />
    );
  });

  return (
    <svg
      viewBox={`0 0 100 ${height}`}
      preserveAspectRatio="none"
      className={className}
      role="presentation"
      aria-hidden="true"
    >
      {triangles}
    </svg>
  );
}
