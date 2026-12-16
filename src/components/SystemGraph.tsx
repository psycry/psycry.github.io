/** Decorative "living system" graph behind the hero headline (design/og-card.html mirrors it). */
const NODES: readonly (readonly [number, number])[] = [
  [60, 90], [170, 40], [300, 70], [420, 30], [110, 200], [240, 170], [380, 160], [460, 250],
  [60, 320], [190, 290], [320, 270], [250, 370], [420, 360],
];
const EDGES: readonly (readonly [number, number])[] = [
  [0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 5], [2, 6], [3, 6], [4, 5], [5, 6], [6, 7],
  [4, 8], [4, 9], [5, 9], [5, 10], [6, 10], [7, 12], [8, 9], [9, 10], [9, 11], [10, 11], [10, 12], [11, 12],
];
const TRACE: readonly number[] = [0, 4, 5, 10, 12];

const at = (i: number): readonly [number, number] => NODES[i] ?? [0, 0];

export function SystemGraph({ className }: { readonly className: string }) {
  const trace = TRACE.map((i) => at(i).join(',')).join(' ');
  return (
    <svg className={className} viewBox="0 0 520 400" fill="none" aria-hidden="true">
      <g className="graph__edges">
        {EDGES.map(([a, b]) => {
          const [x1, y1] = at(a);
          const [x2, y2] = at(b);
          return <line key={`${String(a)}-${String(b)}`} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
      </g>
      <polyline className="graph__trace" points={trace} />
      <g className="graph__nodes">
        {NODES.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={TRACE.includes(i) ? 5 : 3.5} className={TRACE.includes(i) ? 'is-live' : undefined} />
        ))}
      </g>
    </svg>
  );
}
