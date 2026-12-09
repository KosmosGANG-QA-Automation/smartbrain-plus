import { Link } from 'react-router-dom';
import { useI18n } from '../lib/i18n.jsx';
import { useCart } from '../lib/cart.jsx';
import Cover from '../components/Cover.jsx';

export default function Cart() {
  const { t, money } = useI18n(); const cart = useCart();
  if (!cart.count) return (
    <div className="container-x py-24 text-center"><h1 className="font-display text-3xl font-extrabold">{t('cart.empty')}</h1><p className="mt-3 text-muted">{t('cart.emptySub')}</p><Link to="/catalog" className="btn btn-primary mt-8">{t('cart.continue')}</Link></div>);
  return (
    <div className="container-x py-10 sm:py-14">
      <h1 className="font-display text-3xl font-extrabold">{t('cart.title')}</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
        <ul className="space-y-3">
          {cart.items.map(p => (
            <li key={p.id} className="card flex items-center gap-4 p-3">
              <Link to={`/course/${p.id}`} className="block shrink-0"><Cover p={p} compact className="h-20 w-24 shrink-0 rounded-xl" /></Link>
              <div className="min-w-0 flex-1"><Link to={`/course/${p.id}`} className="line-clamp-2 font-display font-bold hover:text-accent">{p.title}</Link><div className="mt-1 text-sm font-semibold">{money(p.priceRub)}</div></div>
              <button className="rounded-full border border-line bg-bg2 px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-red-400/50 hover:bg-red-500/10 hover:text-red-500" onClick={() => cart.remove(p.id)}>{t('cart.remove')}</button>
            </li>))}
        </ul>
        <aside className="card h-fit p-5 lg:sticky lg:top-24">
          <div className="flex items-center justify-between text-lg font-bold"><span>{t('cart.total')}</span><span className="font-display text-2xl">{money(cart.total)}</span></div>
          <Link to="/checkout" className="btn btn-primary mt-5 w-full">{t('cart.checkout')}</Link>
          <Link to="/catalog" className="btn btn-ghost mt-2 w-full">{t('cart.continue')}</Link>
        </aside>
      </div>
    </div>
  );
}
