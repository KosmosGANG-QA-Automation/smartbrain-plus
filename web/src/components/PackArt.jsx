// Единое изображение для всех паков курсов: тёмная сцена с изометрической стопкой книг
const W = 0.866, H = 0.5;
const CX = 200, CY = 168;
const pt = (x, y, z, ox = 0, oy = 0) => [CX + (x - y) * W + ox, CY + (x + y) * H - z + oy];
const poly = pts => pts.map(p => p.map(n => n.toFixed(1)).join(',')).join(' ');

// книги снизу вверх: [верх, корешок, акцент, ширина, глубина, толщина, сдвиг x, сдвиг y]
const BOOKS = [
  ['#6b4bff', '#3d2aa8', '#9d86ff', 150, 104, 17, 0, 0],
  ['#12b5a2', '#0a7a6d', '#5ee6d3', 142, 100, 15, -6, 5],
  ['#ff5c93', '#b83163', '#ff9dbd', 146, 102, 16, 5, -3],
  ['#ffb347', '#c97a14', '#ffd58f', 138, 98, 14, -3, 3],
];

function Book({ b, z0 }) {
  const [top, side, accent, w, d, t, sx, sy] = b;
  const x0 = -w / 2 + sx, y0 = -d / 2 + sy;
  const P = (x, y, z) => pt(x0 + x, y0 + y, z0 + z);
  const topFace = [P(0, 0, t), P(w, 0, t), P(w, d, t), P(0, d, t)];
  const leftFace = [P(0, d, t), P(w, d, t), P(w, d, 0), P(0, d, 0)];      // корешок
  const rightFace = [P(w, 0, t), P(w, d, t), P(w, d, 0), P(w, 0, 0)];     // обрез страниц
  const pageLines = [0.3, 0.55, 0.78].map(k => [P(w, d * 0.04, t * k), P(w, d * 0.96, t * k)]);
  const label = [P(w * .1, d * .72, t), P(w * .56, d * .72, t), P(w * .56, d * .86, t), P(w * .1, d * .86, t)];
  const label2 = [P(w * .1, d * .52, t), P(w * .36, d * .52, t), P(w * .36, d * .62, t), P(w * .1, d * .62, t)];
  return (
    <g strokeLinejoin="round">
      <polygon points={poly(rightFace)} fill="#f3efe6" />
      {pageLines.map((l, i) => <polyline key={i} points={poly(l)} stroke="#cfc8b8" strokeWidth="0.8" fill="none" />)}
      <polygon points={poly(rightFace)} fill="url(#pageShade)" />
      <polygon points={poly(leftFace)} fill={side} />
      <polygon points={poly(topFace)} fill={top} />
      <polygon points={poly(topFace)} fill="url(#topShine)" />
      <polygon points={poly(label)} fill={accent} opacity=".9" />
      <polygon points={poly(label2)} fill="#fff" opacity=".35" />
      <polygon points={poly(topFace)} fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth=".8" />
    </g>
  );
}

export default function PackArt({ className = '' }) {
  let z = 0; const stack = BOOKS.map((b, i) => { const el = <Book key={i} b={b} z0={z} />; z += b[5]; return el; });
  const sparkle = (x, y, s, c, o = 1) => <path key={`${x}${y}`} d={`M${x} ${y - s}L${x + s * .28} ${y - s * .28}L${x + s} ${y}L${x + s * .28} ${y + s * .28}L${x} ${y + s}L${x - s * .28} ${y + s * .28}L${x - s} ${y}L${x - s * .28} ${y - s * .28}Z`} fill={c} opacity={o} />;
  return (
    <svg className={`absolute inset-0 h-full w-full ${className}`} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="pk-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#120f2e" /><stop offset=".55" stopColor="#1a1448" /><stop offset="1" stopColor="#0c1f3a" /></linearGradient>
        <linearGradient id="topShine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".35" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".18" /></linearGradient>
        <linearGradient id="pageShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".2" /></linearGradient>
        <filter id="pk-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="28" /></filter>
        <filter id="pk-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
        <radialGradient id="pk-floor" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#8f78ff" stopOpacity=".55" /><stop offset="1" stopColor="#8f78ff" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#pk-bg)" />
      <circle cx="70" cy="60" r="90" fill="#7c5cff" opacity=".55" filter="url(#pk-blur)" />
      <circle cx="350" cy="250" r="95" fill="#12b5a2" opacity=".45" filter="url(#pk-blur)" />
      <circle cx="330" cy="40" r="55" fill="#ff5c93" opacity=".28" filter="url(#pk-blur)" />
      {/* перспективная сетка пола */}
      <g stroke="#a99bff" strokeOpacity=".16" strokeWidth=".8" fill="none">
        {[0, 1, 2, 3, 4].map(i => <ellipse key={i} cx={CX} cy="226" rx={64 + i * 34} ry={(64 + i * 34) * .38} />)}
        {[-3, -2, -1, 0, 1, 2, 3].map(i => <line key={i} x1={CX + i * 14} y1="212" x2={CX + i * 62} y2="300" />)}
      </g>
      <ellipse cx={CX} cy="226" rx="120" ry="34" fill="url(#pk-floor)" />
      <ellipse cx={CX} cy="228" rx="92" ry="22" fill="#05030f" opacity=".6" filter="url(#pk-soft)" />
      {stack}
      {sparkle(78, 70, 9, '#fff', .85)}{sparkle(326, 92, 6, '#5ee6d3', .9)}{sparkle(300, 36, 4, '#fff', .7)}{sparkle(52, 196, 5, '#ff9dbd', .8)}{sparkle(352, 206, 7, '#ffd58f', .8)}
      <g fill="#fff"><circle cx="120" cy="34" r="1.4" opacity=".7" /><circle cx="250" cy="22" r="1.2" opacity=".6" /><circle cx="372" cy="150" r="1.4" opacity=".6" /><circle cx="30" cy="130" r="1.2" opacity=".6" /><circle cx="160" cy="270" r="1.2" opacity=".4" /><circle cx="270" cy="280" r="1.4" opacity=".5" /></g>
    </svg>
  );
}
