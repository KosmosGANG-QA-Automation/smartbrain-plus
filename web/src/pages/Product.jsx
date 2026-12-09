import { Link, useNavigate, useParams } from 'react-router-dom';
import catalog from '../data/catalog.json';
import packs from '../data/packContents.json';
import { useI18n } from '../lib/i18n.jsx';
import { useCart } from '../lib/cart.jsx';
import Cover from '../components/Cover.jsx';
import ProductCard from '../components/ProductCard.jsx';
import NotFound from './NotFound.jsx';
import { Ico } from '../components/coverArt.jsx';

export default function Product() {
  const { id } = useParams(); const { t, L, lang, money } = useI18n(); const cart = useCart(); const nav = useNavigate();
  const p = catalog.products.find(x => x.id === id);
  if (!p) return <NotFound />;
  const c = L(p); const inCart = cart.has(p.id); const cat = catalog.categories.find(x => x.id === p.category);
  const related = catalog.products.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);
  const buyNow = () => { cart.add(p.id); nav('/checkout'); };
  const facts = [[t('p.format'), t('p.formatV')], [t('p.delivery'), t('p.deliveryV')], [t('p.level'), t(`lvl.${p.level}`)], [t('p.year'), p.year]];
  return (
    <div className="container-x py-8 sm:py-12">
      <nav className="mb-6 text-sm text-muted"><Link to="/catalog" className="hover:text-accent">{t('nav.catalog')}</Link> / <Link to={`/catalog?cat=${p.category}`} className="hover:text-accent">{cat[lang]}</Link></nav>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-12">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Cover p={p} className="aspect-[4/3] rounded-3xl shadow-2xl shadow-black/10" />
          <div className="card mt-4 p-5">
            <div className="font-display text-3xl font-extrabold">{money(p.priceRub)}</div>
            <div className="mt-4 flex flex-col gap-2">
              <button className="btn btn-primary" onClick={buyNow}>{t('p.buy')}</button>
              <button className="btn btn-ghost" onClick={() => cart.add(p.id)} disabled={inCart}>{inCart ? '✓ ' + t('p.inCart') : t('p.add')}</button>
            </div>
            {p.type === 'pack' && <p className="mt-4 rounded-xl bg-accent/10 p-3 text-xs text-accent"><Ico name="gift" className="mr-1.5 inline h-4 w-4 -translate-y-px" />{t('p.giftNote')}</p>}
          </div>
        </div>
        <div>
          <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">{p.type === 'pack' ? `${t('p.pack')} · ${packs[p.id].length} ${t('p.books')}` : t('p.book')}</span>
          <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-4xl">{p.title}</h1>
          <p className="mt-2 text-lg text-accent">{c.tagline}</p>
          <p className="mt-5 leading-relaxed text-muted">{c.desc}</p>
          <dl className="mt-6 flex flex-wrap gap-2">
            {facts.map(([k, v]) => <div key={k} className="inline-flex items-baseline gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-sm"><dt className="text-xs text-muted">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
          </dl>
          <h2 className="mt-10 font-display text-xl font-bold">{t('p.learn')}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {c.learn.map(x => <li key={x} className="card flex gap-3 p-4 text-sm"><span className="mt-0.5 text-accent2">✔</span>{x}</li>)}
          </ul>
          {p.type === 'pack' && <>
            <h2 className="mt-10 font-display text-xl font-bold">{t('p.includes')}</h2>
            <ul className="card mt-4 divide-y divide-line">
              {packs[p.id].map((b, i) => <li key={b.title} className="flex items-center justify-between gap-3 px-4 py-3 text-sm"><span><span className="mr-3 text-muted">{String(i + 1).padStart(2, '0')}</span>{b.title}</span><span className="shrink-0 text-xs text-muted">PDF</span></li>)}
            </ul>
          </>}
          <h2 className="mt-10 font-display text-xl font-bold">{t('p.audience')}</h2>
          <p className="mt-3 text-muted">{c.audience}</p>
        </div>
      </div>
      {related.length > 0 && <section className="mt-20"><h2 className="mb-6 font-display text-2xl font-extrabold">{t('p.related')}</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{related.map(r => <ProductCard key={r.id} p={r} />)}</div></section>}
    </div>
  );
}
