import { ICONS } from './icons.jsx';
import packs from '../data/packContents.json';

// Фрагменты кода для «окна редактора» на обложках паков
const CODE = {
  csharp: [['var', ' app = builder.Build();'], ['app', '.MapGet("/", () => "Hi");'], ['await', ' app.RunAsync();']],
  cpp: [['#include', ' <vector>'], ['std::vector', '<int> v{1, 2, 3};'], ['for', ' (auto x : v) use(x);']],
  python: [['def', ' greet(name):'], ['    return', ' f"Hi, {name}"'], ['print', '(greet("мир"))']],
  java: [['public class', ' Main {'], ['  void', ' main(String[] a) {'], ['    System.out', '.println("Hi");']],
  swift: [['struct', ' HomeView: View {'], ['  var', ' body: some View {'], ['    Text', '("Hello")']],
  kotlin: [['fun', ' main() {'], ['  val', ' xs = listOf(1, 2, 3)'], ['  println', '(xs.map { it * 2 })']],
};
const dots = ['#ff5f57', '#febc2e', '#28c840'];

export default function Cover({ p, className = '' }) {
  const h = p.hue; const Icon = p.icon && ICONS[p.icon]; const code = p.icon && CODE[p.icon]; const n = packs[p.id]?.length;
  const bg = p.grad ? `linear-gradient(145deg, ${p.grad[0]}, ${p.grad[1]})` : `linear-gradient(145deg, hsl(${h} 80% 52%), hsl(${(h + 55) % 360} 75% 38%))`;
  return (
    <div className={`relative overflow-hidden isolate ${className}`} aria-hidden="true" style={{ background: bg, '--cover-bg': p.grad ? p.grad[1] : `hsl(${(h + 55) % 360} 75% 38%)` }}>
      {/* сетка + блик */}
      <div className="absolute inset-0 opacity-25" style={{ backgroundImage: 'radial-gradient(circle at 20% 15%, #fff 0, transparent 40%), linear-gradient(rgba(255,255,255,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.18) 1px, transparent 1px)', backgroundSize: 'auto, 28px 28px, 28px 28px' }} />
      {/* крупный водяной знак */}
      {Icon
        ? <Icon className="absolute -bottom-[18%] -right-[10%] h-[95%] w-auto -rotate-12 text-white opacity-[.13]" />
        : <span className="absolute -bottom-[12%] -right-[4%] font-display text-[9rem] font-extrabold leading-none text-white opacity-[.13]">{p.glyph}</span>}
      {/* окно с кодом */}
      {code && (
        <div className="absolute right-[7%] top-[22%] w-[66%] rotate-[3deg] overflow-hidden rounded-lg bg-black/35 shadow-xl ring-1 ring-white/25 backdrop-blur-[2px]">
          <div className="flex items-center gap-1 bg-white/10 px-2 py-1.5">{dots.map(c => <i key={c} className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />)}</div>
          <pre className="px-2.5 py-2 font-mono text-[9px] leading-[1.55] text-white/80 sm:text-[10px]">
            {code.map(([k, r], i) => <div key={i} className="truncate"><span className="font-semibold text-white">{k}</span>{r}</div>)}
          </pre>
        </div>
      )}
      <div className="absolute inset-0 flex flex-col justify-between p-4 text-white">
        <div className="flex items-start justify-between gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-[.2em] opacity-80">Smart Brain+</span>
          {n && <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold backdrop-blur-sm">{n} PDF</span>}
        </div>
        {Icon
          ? <Icon className="h-[34%] max-h-24 w-auto self-start drop-shadow-lg" />
          : <span className="font-display text-5xl font-extrabold leading-none drop-shadow-sm sm:text-6xl">{p.glyph}</span>}
      </div>
    </div>
  );
}
