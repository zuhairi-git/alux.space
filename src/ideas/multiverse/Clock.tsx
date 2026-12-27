/*
 * One clock for all looks. Its hands never change, and the ten minutes are always the same sixth
 * of the circle; only thickness, size and colour do, in clock.css. So a look can turn into the next.
 */
const round = (value: number) => Math.round(value * 10) / 10;
const at = (degrees: number, radius: number) => {
  const angle = (degrees * Math.PI) / 180;
  return `${round(Math.sin(angle) * radius)} ${round(-Math.cos(angle) * radius)}`;
};
const shape = (points: string[]) => `M${points.join('L')}Z`;

/** Printed dots on a turned grid, that grow away from the clock. */
const dots = (() => {
  const [gap, turn] = [21, Math.PI / 7];
  let path = '';
  for (let row = -48; row <= 48; row++) {
    for (let column = -48; column <= 48; column++) {
      const x = gap * (column * Math.cos(turn) - row * Math.sin(turn));
      const y = gap * (column * Math.sin(turn) + row * Math.cos(turn));
      if (Math.abs(x) > 900 || Math.abs(y) > 420) continue;
      const r = round(Math.min(9.5, (Math.hypot(x, y) - 150) / 44));
      if (r > 1) path += `M${round(x - r)} ${round(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
    }
  }
  return path;
})();
/** The bang around the comic clock. The lengths of the points are set by hand, not by chance. */
const points = [262, 226, 248, 278, 224, 256, 236, 284, 230, 250, 270, 228, 258, 240];
const burst = shape(points.flatMap((length, index) => {
  const step = 360 / points.length;
  return [at(index * step + 6, length), at((index + 0.5) * step + 6, 182)];
}));
const ring = (sides: number, radius: number, start = 0) =>
  shape(Array.from({ length: sides }, (_, index) => at(start + (index * 360) / sides, radius)));
/** Three squares on one centre make a star with twelve points. */
const star = (radius: number) => [0, 30, 60].map((start) => ring(4, radius, start)).join('');

export default function Clock({ bare }: { bare: boolean }) {
  return (
    <svg className="clock-art" viewBox="-160 -160 320 320">
      {!bare && (
        <>
          <path className="clock-dots" d={dots} />
          <path className="clock-burst" d={burst} />
          <g className="clock-star"><path d={star(268)} /><path d={star(190)} /><path d={ring(12, 139, 15)} /></g>
          <g className="clock-bells">
            <path d="M-92 118L-122 152M92 118L122 152" />
            <path className="bell" d="M-128-74A46 46 0 0 1-60-134Z" />
            <path className="bell" d="M128-74A46 46 0 0 0 60-134Z" />
            <path d="M0-132V-156M-14-158H14" />
          </g>
          <circle className="clock-weight" r="139" />
        </>
      )}
      <circle className="clock-face" />
      <circle className="clock-ten" transform="rotate(-90)" />
      {!bare && (
        <g className="clock-ticks">
          {Array.from({ length: 12 }, (_, index) => <path key={index} className={index % 3 ? '' : 'quarter'} d="M0-116V-104" transform={`rotate(${index * 30})`} />)}
        </g>
      )}
      <g className="clock-hands"><path d="M0 0V-88" /><path d="M0 0H-60" /></g>
      <circle className="clock-hub" />
    </svg>
  );
}
