import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import catalog from '../data/catalog.json';
import { useI18n } from '../lib/i18n.jsx';
import ProductCard from '../components/ProductCard.jsx';

export default function Catalog() {
  const { t, lang } = useI18n();
  const [sp, setSp] = useSearchParams();
  const cat = sp.get('cat') || 'all', type = sp.get('type') || 'all', sort = sp.get('sort') || 'pop', q = sp.get('q') || '';
  const set = (k, v, def) => setSp(prev => { const n = new URLSearchParams(prev); v === def || !v ? n.delete(k) : n.set(k, v); return n; }, { replace: true });
  const list = useMemo(() => {
    let r = catalog.products.filter(p => (cat === 'all' || p.category === cat) && (type === 'all' || p.type === type) && p.title.toLowerCase().includes(q.trim().toLowerCase()));
    if (sort === 'asc') r = [...r].sort((a, b) => a.priceRub - b.priceRub); if (sort === 'desc') r = [...r].sort((a, b) => b.priceRub - a.priceRub);
    return r;
  }, [cat, type, sort, q]);
  const section = catalog.categories.find(c => c.id === cat);
  const Chip = ({ active, onClick, children }) => <button className="chip" aria-pressed={active} onClick={onClick}>{children}</button>;
  return (
    <div className="container-x py-10 sm:py-14">
      <Link to="/courses" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">← {t('hub.back')}</Link>
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">{section ? section[lang] : type === 'pack' ? t('cat.type.pack') : t('cat.title')}</h1>
      <p className="mt-2 text-muted">{section ? (lang === 'ru' ? section.ruDesc : section.enDesc) : t('cat.sub')}</p>
      <div className="card mt-8 space-y-4 p-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input className="input sm:max-w-sm" type="search" placeholder={t('cat.search')} value={q} onChange={e => set('q', e.target.value, '')} aria-label={t('cat.search')} />
          <select className="input sm:ml-auto sm:max-w-[220px]" value={sort} onChange={e => set('sort', e.target.value, 'pop')} aria-label={t('cat.sort')}>
            <option value="pop">{t('cat.sort.pop')}</option><option value="asc">{t('cat.sort.asc')}</option><option value="desc">{t('cat.sort.desc')}</option>
          </select>
        </div>
        <div className="flex flex-wrap gap-2">
          <Chip active={cat === 'all'} onClick={() => set('cat', 'all', 'all')}>{t('cat.all')}</Chip>
          {catalog.categories.map(c => <Chip key={c.id} active={cat === c.id} onClick={() => set('cat', c.id)}>{c[lang]}</Chip>)}
          <span className="mx-1 hidden w-px bg-line sm:block" />
          {['all', 'pack', 'single'].map(v => <Chip key={v} active={type === v} onClick={() => set('type', v, 'all')}>{t(`cat.type.${v}`)}</Chip>)}
        </div>
      </div>
      <p className="mt-6 text-sm text-muted">{t('cat.found')}: {list.length}</p>
      {list.length ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.map(p => <ProductCard key={p.id} p={p} />)}</div>
      ) : <p className="py-20 text-center text-muted">{t('cat.none')}</p>}
    </div>
  );
}
