import { Link } from 'react-router-dom';
import Cover from './Cover.jsx';
import { useI18n } from '../lib/i18n.jsx';
import { useCart } from '../lib/cart.jsx';
import packs from '../data/packContents.json';

export default function ProductCard({ p }) {
  const { t, L, money } = useI18n(); const cart = useCart(); const inCart = cart.has(p.id); const c = L(p);
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5">
      <Link to={`/course/${p.id}`} className="block">
        <Cover p={p} className="aspect-[4/3]" />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded-full bg-accent/10 px-2.5 py-1 text-accent">{p.type === 'pack' ? `${t('p.pack')} · ${packs[p.id]?.length} ${t('p.books')}` : t('p.book')}</span>
          {p.bestseller && <span className="rounded-full bg-amber-400/20 px-2.5 py-1 text-amber-600 dark:text-amber-300">★ {t('p.hit')}</span>}
        </div>
        <Link to={`/course/${p.id}`} className="font-display text-lg font-bold leading-snug hover:text-accent">{p.title}</Link>
        <p className="line-clamp-2 text-sm text-muted">{c.tagline}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <span className="font-display text-xl font-extrabold">{money(p.priceRub)}</span>
          <button className={`btn !px-4 !py-2 text-sm ${inCart ? 'btn-ghost' : 'btn-primary'}`} onClick={() => cart.add(p.id)} disabled={inCart}>{inCart ? '✓ ' + t('p.inCart') : t('p.add')}</button>
        </div>
      </div>
    </article>
  );
}
