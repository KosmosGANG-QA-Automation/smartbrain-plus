import { ICONS } from './icons.jsx';
import { ART, LINE_ICONS, WinBody } from './coverArt.jsx';
import packs from '../data/packContents.json';
import PackArt from './PackArt.jsx';

// Код в «окне редактора» на обложках паков
const CODE = {
  csharp: [['using', ' Microsoft.AspNetCore;'], ['var', ' app = builder.Build();'], ['app', '.MapGet("/", () => "Hi");'], ['await', ' app.RunAsync();']],
  cpp: [['#include', ' <vector>'], ['std::vector', '<int> v{1, 2, 3};'], ['for', ' (auto x : v)'], ['  std::cout', ' << x;']],
  python: [['import', ' pandas as pd'], ['def', ' greet(name):'], ['    return', ' f"Hi, {name}"'], ['print', '(greet("мир"))']],
  java: [['public class', ' Main {'], ['  void', ' main(String[] a) {'], ['    System.out', '.println("Hi");'], ['}', '']],
  swift: [['import', ' SwiftUI'], ['struct', ' HomeView: View {'], ['  var', ' body: some View {'], ['    Text', '("Hello")']],
  kotlin: [['fun', ' main() {'], ['  val', ' xs = listOf(1, 2, 3)'], ['  println', '(xs.map { it * 2 })'], ['}', '']],
};
// Метки технологий, «плавающие» на обложке
const TAGS = {
  'csharp-master-pack': ['.NET 6', 'ASP.NET', 'LINQ', 'SaaS'], 'cpp-master-pack': ['STL', 'RAII', 'ROS 2', 'ML'],
  'python-master-pack': ['pandas', 'asyncio', 'patterns', 'ML'], 'java-master-pack': ['Spring', 'JPA', 'Quarkus', 'JVM'],
  'swift-master-pack': ['SwiftUI', 'Xcode', 'iOS 18', 'App Store'], 'kotlin-master-pack': ['Compose', 'Coroutines', 'Android', 'Play'],
  'philosophy-of-software-design': ['modules', 'API', 'clean'], 'functional-design-architecture': ['pure', 'monads', 'FP'],
  'system-design-interview': ['scale', 'cache', 'CAP'], 'ux-design-figma': ['Figma', 'UX', 'prototype'],
  'web-design-playground': ['HTML5', 'CSS3', 'JS'], 'prompt-engineering': ['GPT', 'few-shot', 'chains'],
  '99-bottles-of-oop': ['OOP', 'SOLID', 'refactor'], 'hands-on-ethical-hacking': ['pentest', 'nmap', 'CVE'],
  'cyber-threat-hunting': ['IOC', 'MITRE', 'SIEM'], 'defense-in-depth': ['layers', 'zero trust', 'IDS'],
  'cybersecurity-strategies': ['risk', 'NIST', 'SOC'], 'cyber-security-for-beginners': ['malware', 'BYOD', 'VPN'],
  'qradar-soc': ['QRadar', 'SIEM', 'SOC'], 'ciso-cyber-resilience': ['CISO', 'risk', 'IR'], 'automotive-cybersecurity': ['CAN', 'ISO 21434', 'ECU'],
};
const dots = ['#ff5f57', '#febc2e', '#28c840'];
const Chip = ({ children, className = '', style }) => <span style={style} className={`absolute rounded-full bg-white/20 px-2 py-0.5 text-[9px] font-semibold tracking-wide text-white shadow-sm ring-1 ring-white/35 backdrop-blur-sm sm:text-[10px] ${className}`}>{children}</span>;

export default function Cover({ p, className = '' }) {
  if (p.type === 'pack') return <div className={`relative overflow-hidden isolate bg-[#120f2e] ${className}`} aria-hidden="true"><PackArt /></div>;
  const h = p.hue; const n = packs[p.id]?.length; const art = ART[p.id]; const tags = TAGS[p.id] || [];
  const Icon = p.icon ? ICONS[p.icon] : art ? LINE_ICONS[art.icon] : null;
  const filled = !!p.icon;
  const win = p.icon ? { win: 'code', lines: CODE[p.icon] } : art;
  const c1 = p.grad ? p.grad[0] : `hsl(${h} 80% 55%)`; const c2 = p.grad ? p.grad[1] : `hsl(${(h + 55) % 360} 75% 36%)`;
  return (
    <div className={`relative overflow-hidden isolate ${className}`} aria-hidden="true"
      style={{ background: `radial-gradient(120% 90% at 0% 0%, ${c1}, transparent 60%), radial-gradient(100% 100% at 100% 100%, ${c2}, transparent 70%), linear-gradient(145deg, ${c1}, ${c2})`, '--cover-bg': c2 }}>
      {/* фон: сетка, точки, свечение, диагональные блики */}
      <div className="absolute inset-0 opacity-[.22]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)', backgroundSize: '26px 26px' }} />
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.9) 1px, transparent 1.4px)', backgroundSize: '13px 13px', maskImage: 'radial-gradient(circle at 80% 85%, #000, transparent 60%)', WebkitMaskImage: 'radial-gradient(circle at 80% 85%, #000, transparent 60%)' }} />
      <div className="absolute -left-12 -top-14 h-44 w-44 rounded-full bg-white/30 blur-3xl" />
      <div className="absolute -bottom-16 -right-10 h-48 w-48 rounded-full bg-black/25 blur-3xl" />
      <div className="absolute -left-10 top-[38%] h-7 w-[150%] -rotate-[14deg] bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="absolute -left-10 top-[58%] h-3 w-[150%] -rotate-[14deg] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <i className="absolute left-[44%] top-[10%] h-1.5 w-1.5 rounded-full bg-white/70" /><i className="absolute left-[30%] top-[62%] h-1 w-1 rounded-full bg-white/60" /><i className="absolute right-[12%] top-[8%] h-1 w-1 rounded-full bg-white/60" />
      {/* водяной знак */}
      {Icon
        ? <Icon className={`absolute -bottom-[20%] -right-[12%] h-[100%] w-auto -rotate-12 text-white ${filled ? 'opacity-[.12]' : 'opacity-[.15]'}`} />
        : <span className="absolute -bottom-[12%] -right-[4%] font-display text-[9rem] font-extrabold leading-none text-white opacity-[.13]">{p.glyph}</span>}
      {/* окно с содержимым */}
      {win && (
        <div className="absolute right-[6%] top-[20%] w-[70%] rotate-[3deg] overflow-hidden rounded-xl bg-black/40 shadow-2xl shadow-black/30 ring-1 ring-white/30 backdrop-blur-[3px]">
          <div className="flex items-center gap-1 bg-white/10 px-2 py-1.5">{dots.map(c => <i key={c} className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />)}<span className="ml-auto h-1 w-8 rounded-full bg-white/25" /></div>
          {win.win === 'code'
            ? <pre className="px-2.5 py-2 font-mono text-[9px] leading-[1.55] text-white/80 sm:text-[10px]">{win.lines.map(([k, r], i) => <div key={i} className="truncate"><span className="mr-2 select-none text-white/35">{i + 1}</span><span className="font-semibold text-white">{k}</span>{r}</div>)}</pre>
            : <WinBody art={win} />}
        </div>
      )}
      {/* плавающие метки */}
      {tags[0] && <Chip className="left-[5%] top-[24%] -rotate-6">{tags[0]}</Chip>}
      {tags[1] && <Chip className="bottom-[26%] right-[7%] rotate-3">{tags[1]}</Chip>}
      {tags[2] && <Chip className="bottom-[10%] right-[24%] -rotate-3">{tags[2]}</Chip>}
      {tags[3] && <Chip className="left-[48%] top-[5%] -rotate-3">{tags[3]}</Chip>}
      <div className="absolute inset-0 flex flex-col justify-between p-4 text-white">
        <div className="flex items-start justify-between gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-[.2em] opacity-85">Smart Brain+</span>
          <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold ring-1 ring-white/30 backdrop-blur-sm">{n ? `${n} PDF` : 'PDF'}</span>
        </div>
        {Icon
          ? <Icon className={`self-start drop-shadow-lg ${filled ? 'h-[34%] max-h-24 w-auto' : 'h-[36%] max-h-24 w-auto rounded-2xl bg-white/15 p-2.5 ring-1 ring-white/35 backdrop-blur-sm'}`} />
          : <span className="font-display text-5xl font-extrabold leading-none drop-shadow-sm sm:text-6xl">{p.glyph}</span>}
      </div>
    </div>
  );
}
