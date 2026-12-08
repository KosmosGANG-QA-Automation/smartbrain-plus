import { SCENES, TOKEN } from '../data/bookScenes.js';

// Свои картинки: положите файл с именем <id-книги>.jpg|png|webp в src/assets/covers — он заменит сгенерированную сцену
const IMAGES = import.meta.glob('../assets/covers/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' });
const byId = Object.fromEntries(Object.entries(IMAGES).map(([k, v]) => [k.split('/').pop().replace(/\.[^.]+$/, ''), v]));

// Детерминированный «дождь» символов для хакерской сцены
const rain = seed => { let x = seed; const ch = '01アイウエオカキクケコ{}<>/#$%&*+=ABCDEF'; const col = []; for (let c = 0; c < 26; c++) { let s = ''; for (let i = 0; i < 16; i++) { x = (x * 1664525 + 1013904223) >>> 0; s += ch[x % ch.length]; } col.push(s); } return col; };
const hash = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

function Ide({ sc }) {
  const u = v => `${v}cqw`;
  return (
    <div className="absolute inset-0 flex flex-col font-mono" style={{ background: '#1e1e1e', containerType: 'inline-size' }}>
      <div className="flex shrink-0 items-end" style={{ height: u(8.5), background: '#252526', paddingLeft: u(6.5) }}>
        <div className="flex items-center" style={{ height: u(8.5), padding: `0 ${u(3)}`, background: '#1e1e1e', borderTop: `${u(.6)} solid ${sc.accent}`, color: '#fff', fontSize: u(3), gap: u(1.6) }}>
          <i style={{ width: u(2), height: u(2), borderRadius: 99, background: sc.accent }} />{sc.file}<span style={{ color: '#888', marginLeft: u(1) }}>×</span>
        </div>
        <div className="flex items-center" style={{ height: u(8.5), padding: `0 ${u(3)}`, color: '#7a7a7a', fontSize: u(3) }}>README.md</div>
      </div>
      <div className="relative flex min-h-0 flex-1">
        <div className="flex shrink-0 flex-col items-center" style={{ width: u(6.5), background: '#333', paddingTop: u(2.5), gap: u(2.2) }}>
          {[1, 0, 0, 0].map((a, i) => <i key={i} style={{ width: u(3), height: u(3), borderRadius: u(.6), background: a ? '#d7d7d7' : '#6b6b6b' }} />)}
        </div>
        <div className="min-w-0 flex-1 overflow-hidden" style={{ padding: `${u(2)} 0 0 ${u(2)}`, fontSize: u(3.15), lineHeight: 1.62 }}>
          {sc.lines.map((l, i) => (
            <div key={i} className="flex whitespace-pre" style={{ background: i === 3 ? 'rgba(255,255,255,.06)' : undefined }}>
              <span style={{ width: u(5.5), color: i === 3 ? '#c6c6c6' : '#5a5a5a', textAlign: 'right', paddingRight: u(2.6), flexShrink: 0 }}>{i + 1}</span>
              <span>{l.map(([t, x], j) => <span key={j} style={{ color: TOKEN[t] }}>{x}</span>)}</span>
            </div>))}
        </div>
        <div className="absolute right-0 top-0 hidden h-full sm:block" style={{ width: u(11), background: 'rgba(255,255,255,.03)', padding: `${u(2)} ${u(1.4)}` }}>
          {sc.lines.map((l, i) => <i key={i} className="block" style={{ height: u(.9), marginBottom: u(1), width: u(Math.min(9, 2 + l.reduce((a, [, x]) => a + x.length, 0) * .22)), background: TOKEN[l[l.length > 1 ? 1 : 0][0]], opacity: .45, borderRadius: 2 }} />)}
        </div>
      </div>
      <div className="flex shrink-0 items-center justify-between" style={{ height: u(6), background: sc.accent === '#f7df1e' ? '#b59f00' : '#007acc', color: '#fff', fontSize: u(2.5), padding: `0 ${u(2.4)}` }}>
        <span>⎇ main  ⊗ 0  ⚠ 0</span><span>Ln 4, Col 12   UTF-8   {sc.lang}</span>
      </div>
    </div>
  );
}

function Hack({ sc, id }) {
  const a = sc.accent; const cols = rain(hash(id));
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`hb-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#070b12" /><stop offset="1" stopColor="#02030a" /></linearGradient>
        <linearGradient id={`hf-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset=".75" stopColor="#fff" stopOpacity=".1" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <mask id={`hm-${id}`}><rect width="400" height="300" fill={`url(#hf-${id})`} /></mask>
        <filter id={`hg-${id}`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22" /></filter>
        <radialGradient id={`hr-${id}`} cx=".5" cy=".4" r=".6"><stop offset="0" stopColor={a} stopOpacity=".5" /><stop offset="1" stopColor={a} stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#hb-${id})`} />
      <g mask={`url(#hm-${id})`} fill={a} fontFamily="monospace" fontSize="9">
        {cols.map((s, i) => <text key={i} x={8 + i * 15.3} y="4" opacity={.14 + (i * 37 % 10) / 28} style={{ writingMode: 'vertical-rl', textOrientation: 'upright', letterSpacing: 1 }}>{s}</text>)}
      </g>
      <ellipse cx="200" cy="105" rx="150" ry="95" fill={`url(#hr-${id})`} />
      <ellipse cx="200" cy="100" rx="95" ry="55" fill={a} opacity=".35" filter={`url(#hg-${id})`} />
      {/* монитор */}
      <rect x="116" y="40" width="168" height="108" rx="6" fill="#05080d" stroke={a} strokeOpacity=".7" strokeWidth="1.5" />
      <rect x="122" y="46" width="156" height="96" rx="3" fill="#03060a" />
      <g fontFamily="monospace" fontSize="7.4" fill={a}>
        {sc.screen.map((l, i) => <text key={i} x="129" y={60 + i * 14} opacity={i === sc.screen.length - 1 ? 1 : .88} fontWeight={i === sc.screen.length - 1 ? 700 : 400}>{l}</text>)}
        <rect x="129" y={60 + (sc.screen.length) * 14 - 8} width="5" height="8" opacity=".9" />
      </g>
      <path d="M190 148h20l6 16h-32z" fill="#0b0f16" /><rect x="170" y="164" width="60" height="4" rx="2" fill="#0b0f16" />
      {/* стол */}
      <rect x="0" y="205" width="400" height="95" fill="#05070c" />
      <rect x="0" y="205" width="400" height="1.5" fill={a} opacity=".5" />
      <rect x="150" y="214" width="100" height="9" rx="3" fill="#0b1018" stroke={a} strokeOpacity=".35" />
      {/* хакер в худи со спины */}
      <path d="M96 300C96 236 140 212 200 212C260 212 304 236 304 300Z" fill="#04060a" />
      <path d="M96 300C96 236 140 212 200 212" fill="none" stroke={a} strokeOpacity=".55" strokeWidth="1.6" />
      <path d="M304 300C304 236 260 212 200 212" fill="none" stroke={a} strokeOpacity=".25" strokeWidth="1.2" />
      <path d="M200 150C168 150 158 176 160 198C162 214 180 222 200 222C220 222 238 214 240 198C242 176 232 150 200 150Z" fill="#06080d" />
      <path d="M160 198C158 176 168 150 200 150" fill="none" stroke={a} strokeOpacity=".7" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M176 212C184 226 216 226 224 212" fill="none" stroke="#0e131c" strokeWidth="3" />
      <rect x="0" y="0" width="400" height="300" fill="none" stroke="#000" strokeOpacity=".4" strokeWidth="30" />
    </svg>
  );
}

export default function BookCover({ p, className = '' }) {
  const img = byId[p.id]; const sc = SCENES[p.id];
  return (
    <div className={`relative overflow-hidden isolate bg-[#0b0d12] ${className}`} aria-hidden="true">
      {img ? <img src={img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        : sc?.kind === 'ide' ? <Ide sc={sc} />
        : sc?.kind === 'hack' ? <Hack sc={sc} id={p.id} />
        : <div className="absolute inset-0" style={{ background: `linear-gradient(145deg, hsl(${p.hue} 70% 40%), hsl(${(p.hue + 55) % 360} 70% 22%))` }} />}
      <span className="absolute right-2.5 top-2 rounded-full bg-black/45 px-2 py-0.5 text-[10px] font-bold text-white ring-1 ring-white/25 backdrop-blur-sm">PDF</span>
    </div>
  );
}
