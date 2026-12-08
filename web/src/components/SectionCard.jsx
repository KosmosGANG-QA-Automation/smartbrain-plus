import { Link } from 'react-router-dom';
import catalog from '../data/catalog.json';
import { useI18n } from '../lib/i18n.jsx';

const plural = (n, lang) => lang === 'ru' ? (n % 10 === 1 && n % 100 !== 11 ? 'материал' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'материала' : 'материалов') : (n === 1 ? 'item' : 'items');
export default function SectionCard({ s, size = 'md' }) {
  const { t, lang } = useI18n();
  const cat = catalog.categories.find(c => c.id === s.id);
  const name = cat ? cat[lang] : s[lang]; const desc = cat ? (lang === 'ru' ? cat.ruDesc : cat.enDesc) : (lang === 'ru' ? s.ruDesc : s.enDesc);
  const count = s.id === 'packs' ? catalog.products.filter(p => p.type === 'pack').length : catalog.products.filter(p => p.category === s.id).length;
  return (
    <Link to={s.to} className="card group relative flex h-full flex-col overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-accent/60 hover:shadow-2xl hover:shadow-accent/10">
      <div className="relative grid place-items-center overflow-hidden bg-[#0b0f1d] py-4">
        <div aria-hidden className="absolute inset-0 opacity-70" style={{ background: 'radial-gradient(60% 70% at 50% 45%, color-mix(in srgb, var(--accent) 35%, transparent), transparent 70%)' }} />
        <img src={s.img} alt="" loading="lazy" className={`relative object-cover transition-transform duration-300 group-hover:scale-105 ${size === 'lg' ? 'h-52 w-52' : 'h-44 w-44'}`}
          style={{ WebkitMaskImage: 'radial-gradient(circle at center, #000 58%, transparent 74%)', maskImage: 'radial-gradient(circle at center, #000 58%, transparent 74%)' }} />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-xl font-bold">{name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{desc}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">{s.topics.map(x => <span key={x} className="rounded-full border border-line bg-bg2 px-2.5 py-1 text-xs font-medium text-muted">{x}</span>)}</div>
        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="text-xs font-semibold text-muted">{count} {plural(count, lang)}</span>
          <span className="text-sm font-semibold text-accent">{t('hub.open')} <span className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
        </div>
      </div>
    </Link>
  );
}
