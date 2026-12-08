// Тематическое оформление обложек отдельных книг: иконка + «окно» с содержимым по теме книги
const S = d => props => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{d}</svg>;
export const LINE_ICONS = {
  shield: S(<><path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6z" /><path d="m8.8 12 2.3 2.3 4.2-4.6" /></>),
  lock: S(<><rect x="5.5" y="10.5" width="13" height="9.5" rx="2" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5M12 14.5v2" /></>),
  radar: S(<><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.5" /><path d="m12 12 6-6" /></>),
  layers: S(<><path d="m12 3-9 5 9 5 9-5z" /><path d="m3 12.5 9 5 9-5M3 17l9 5 9-5" /></>),
  lambda: S(<><path d="M7 4h3l7 16" /><path d="M11.6 12 6 20" /></>),
  servers: S(<><rect x="4" y="4" width="16" height="6" rx="1.5" /><rect x="4" y="14" width="16" height="6" rx="1.5" /><path d="M8 7h.01M8 17h.01M12 7h5M12 17h5" /></>),
  pen: S(<><path d="m4 20 1-4L16 5l3 3L8 19z" /><path d="m14 7 3 3" /></>),
  browser: S(<><rect x="3" y="4.5" width="18" height="15" rx="2" /><path d="M3 9h18M6 6.8h.01M9 6.8h.01" /></>),
  sparkle: S(<><path d="m11 3 1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z" /><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" /></>),
  bottle: S(<><path d="M10 3h4v4l2 3v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10l2-3z" /><path d="M8 13.5h8" /></>),
  car: S(<><path d="m3 14 2-5a2 2 0 0 1 1.9-1.3h10.2A2 2 0 0 1 19 9l2 5v4H3z" /><path d="M3 14h18M7.5 17.5h.01M16.5 17.5h.01" /></>),
  search: S(<><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>),
  terminal: S(<><rect x="3.5" y="5" width="17" height="14" rx="2" /><path d="m7 10 3 2-3 2M12 15h5" /></>),
};

// window: тип содержимого «окна»; icon: ключ из LINE_ICONS
export const ART = {
  'philosophy-of-software-design': { icon: 'layers', win: 'code', lines: [['class', ' Module {'], ['  // deep', ' module,'], ['  // simple', ' interface'], ['}', '']] },
  'functional-design-architecture': { icon: 'lambda', win: 'code', lines: [['const', ' app = compose('], ['  validate,', ''], ['  transform,', ''], ['  save', ')(input);']] },
  'system-design-interview': { icon: 'servers', win: 'diagram', nodes: ['Client', 'LB', 'API', 'DB'] },
  'ux-design-figma': { icon: 'pen', win: 'wire' },
  'web-design-playground': { icon: 'browser', win: 'code', lines: [['<section', ' class="hero">'], ['  <h1>', 'Hello</h1>'], ['  <button>', 'Start</button>'], ['</section>', '']] },
  'prompt-engineering': { icon: 'sparkle', win: 'chat' },
  '99-bottles-of-oop': { icon: 'bottle', win: 'code', lines: [['class', ' Bottles {'], ['  verse', '(n) {'], ['    return', ' `${n} bottles`'], ['}', '']] },
  'hands-on-ethical-hacking': { icon: 'terminal', win: 'code', lines: [['$ nmap', ' -sV 10.0.0.5'], ['22/tcp', ' open  ssh'], ['80/tcp', ' open  http'], ['$ ', '_']] },
  'cyber-threat-hunting': { icon: 'radar', win: 'code', lines: [['ALERT', ' beaconing 10.0.2.7'], ['HUNT', '  dns.tunnel = true'], ['FOUND', ' C2 channel']] },
  'defense-in-depth': { icon: 'shield', win: 'rings' },
  'cybersecurity-strategies': { icon: 'shield', win: 'chart' },
  'cyber-security-for-beginners': { icon: 'lock', win: 'check', items: ['Пароли', '2FA', 'Обновления'] },
  'qradar-soc': { icon: 'search', win: 'chart' },
  'ciso-cyber-resilience': { icon: 'shield', win: 'check', items: ['Риски', 'Инциденты', 'Восстановление'] },
  'automotive-cybersecurity': { icon: 'car', win: 'code', lines: [['CAN', ' 0x1A3 [8] 00 FF 12'], ['ECU', ' brake: OK'], ['IDS', ' anomaly blocked']] },
};

export function WinBody({ art }) {
  const line = 'rounded-full bg-white/35';
  switch (art.win) {
    case 'code': return <pre className="px-2.5 py-2 font-mono text-[9px] leading-[1.55] text-white/80 sm:text-[10px]">{art.lines.map(([k, r], i) => <div key={i} className="truncate"><span className="font-semibold text-white">{k}</span>{r}</div>)}</pre>;
    case 'chat': return <div className="space-y-1.5 p-2.5"><div className="ml-auto w-[78%] rounded-lg rounded-br-sm bg-white/90 px-2 py-1 text-[9px] font-medium text-slate-800 sm:text-[10px]">Объясни как эксперт</div><div className="w-[88%] rounded-lg rounded-bl-sm bg-white/20 px-2 py-1 text-[9px] text-white sm:text-[10px]">Шаг 1. Задай роль…</div><div className={`h-1 w-1/2 ${line}`} /></div>;
    case 'wire': return <div className="grid grid-cols-[1fr_1.6fr] gap-1.5 p-2.5"><div className="space-y-1.5"><div className="h-5 rounded bg-white/45" /><div className={`h-1.5 ${line}`} /><div className={`h-1.5 w-2/3 ${line}`} /></div><div className="space-y-1.5"><div className="h-9 rounded bg-white/25 ring-1 ring-white/40" /><div className="flex gap-1.5"><div className="h-3.5 flex-1 rounded bg-white/45" /><div className="h-3.5 flex-1 rounded bg-white/25" /></div></div></div>;
    case 'diagram': return <div className="flex items-center justify-between gap-1 p-3">{art.nodes.map((n, i) => <div key={n} className="flex items-center gap-1"><span className="rounded bg-white/90 px-1.5 py-1 text-[8px] font-bold text-slate-800 sm:text-[9px]">{n}</span>{i < art.nodes.length - 1 && <span className="text-[10px] text-white/70">→</span>}</div>)}</div>;
    case 'rings': return <div className="grid place-items-center py-2.5"><div className="grid h-14 w-14 place-items-center rounded-full border-2 border-white/40"><div className="grid h-9 w-9 place-items-center rounded-full border-2 border-white/60"><div className="h-4 w-4 rounded-full bg-white" /></div></div></div>;
    case 'chart': return <div className="flex h-[52px] items-end gap-1.5 px-3 py-2.5">{[40, 65, 50, 85, 60, 95].map((h, i) => <div key={i} className="flex-1 rounded-t bg-white/80" style={{ height: `${h}%`, opacity: .45 + i * .09 }} />)}</div>;
    case 'check': return <div className="space-y-1 px-2.5 py-2 text-[9px] font-medium text-white sm:text-[10px]">{art.items.map(i => <div key={i} className="flex items-center gap-1.5"><span className="grid h-3 w-3 place-items-center rounded-sm bg-emerald-400 text-[8px] text-slate-900">✓</span>{i}</div>)}</div>;
    default: return null;
  }
}

// Дополнительные иконки интерфейса (вместо эмодзи)
Object.assign(LINE_ICONS, {
  file: S(<><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></>),
  bolt: S(<path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H13z" />),
  receipt: S(<><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" /><path d="M9 8h6M9 12h6" /></>),
  infinity: S(<path d="M12 12c-1.6-2.4-3-3.5-4.7-3.5a3.5 3.5 0 0 0 0 7c1.7 0 3.1-1.100 4.700-3.500zm0 0c1.600 2.400 3 3.500 4.700 3.500a3.500 3.500 0 0 0 0-7c-1.700 0-3.100 1.100-4.700 3.500z" />),
  gift: S(<><rect x="3.5" y="8.5" width="17" height="4" rx="1" /><path d="M5 12.5V20h14v-7.500M12 8.500V20" /><path d="M12 8.500C10.500 8.500 8 8 8 6s2.500-2.500 4 2.500zm0 0c1.500 0 4-.500 4-2.500s-2.500-2.500-4 2.500z" /></>),
  alert: S(<><path d="M12 3.500 2.500 20h19z" /><path d="M12 10v4.500M12 17.500h.01" /></>),
  code: S(<><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></>),
  pencil: S(<><path d="m4 20 1-4L16 5l3 3L8 19z" /></>),
});
export const Ico = ({ name, className = 'h-5 w-5' }) => { const I = LINE_ICONS[name]; return I ? <I className={className} /> : null; };
