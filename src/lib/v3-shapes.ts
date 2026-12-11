/** Deterministic shapes for the poster version, so the server and every visit draw the same edges. */
function random(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

export const TEAR_WIDTH = 1440;
export const TEAR_HEIGHT = 150;

/** A torn paper edge filling the bottom of a 1440 by 150 box, with a few drops of paint above it. */
export function tear(seed: number) {
  const next = random(seed);
  const points: string[] = [];
  let y = 70 + next() * 30;
  for (let x = 0; x <= TEAR_WIDTH; x += 12 + next() * 22) {
    y = Math.min(130, Math.max(28, y + (next() - 0.5) * 26 + (next() < 0.08 ? -30 : 0)));
    points.push(`${x.toFixed(0)},${y.toFixed(0)}`);
  }
  const edge = `M0,${TEAR_HEIGHT} L${points.join(" L")} L${TEAR_WIDTH},${TEAR_HEIGHT} Z`;
  const drops = Array.from({ length: 9 }, () => ({ cx: Math.round(next() * TEAR_WIDTH), cy: Math.round(8 + next() * 40), r: Math.round(3 + next() * 9) }));
  return { edge, drops };
}

/** A soft closed blob around the origin with radius near 100. */
export function blob(seed: number, wobble = 0.22) {
  const next = random(seed);
  const count = 9;
  const points = Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * Math.PI * 2;
    const radius = 100 * (1 - wobble / 2 + next() * wobble);
    return [Math.cos(angle) * radius, Math.sin(angle) * radius];
  });
  const mid = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const start = mid(points[count - 1], points[0]);
  let d = `M${start[0].toFixed(1)},${start[1].toFixed(1)}`;
  for (let index = 0; index < count; index++) {
    const point = points[index];
    const end = mid(point, points[(index + 1) % count]);
    d += ` Q${point[0].toFixed(1)},${point[1].toFixed(1)} ${end[0].toFixed(1)},${end[1].toFixed(1)}`;
  }
  return `${d} Z`;
}
