// Обложка курса, нарисованная на CSS — без картинок, мгновенно грузится
export default function Cover({ p, className = '' }) {
  const h = p.hue;
  return (
    <div className={`relative overflow-hidden isolate ${className}`} aria-hidden="true"
      style={{ background: `linear-gradient(145deg, hsl(${h} 80% 52%), hsl(${(h + 55) % 360} 75% 38%))` }}>
      <div className="absolute inset-0 opacity-25" style={{ backgroundImage: 'radial-gradient(circle at 20% 15%, #fff 0, transparent 40%), linear-gradient(rgba(255,255,255,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.18) 1px, transparent 1px)', backgroundSize: 'auto, 28px 28px, 28px 28px' }} />
      {p.type === 'pack' && <><div className="absolute -right-6 top-6 h-[85%] w-3/4 rotate-6 rounded-xl bg-white/10 ring-1 ring-white/20" /><div className="absolute -right-2 top-3 h-[85%] w-3/4 rotate-3 rounded-xl bg-white/10 ring-1 ring-white/20" /></>}
      <div className="absolute inset-0 flex flex-col justify-between p-4 text-white">
        <span className="text-[10px] font-semibold uppercase tracking-[.2em] opacity-80">Smart Brain+</span>
        <span className="font-display text-5xl font-extrabold leading-none drop-shadow-sm sm:text-6xl">{p.glyph}</span>
      </div>
    </div>
  );
}
