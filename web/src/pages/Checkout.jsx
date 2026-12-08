import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useI18n } from '../lib/i18n.jsx';
import { useCart } from '../lib/cart.jsx';
import { api } from '../lib/api.js';
import { useAuth } from '../lib/auth.jsx';
import { Ico } from '../components/coverArt.jsx';

export default function Checkout() {
  const { t, money } = useI18n(); const cart = useCart();
  const [email, setEmail] = useState(() => localStorage.getItem('email') || '');
  const [code, setCode] = useState(''); const [promo, setPromo] = useState(null);
  const [consent, setConsent] = useState(false); const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  const { user } = useAuth(); const me = user?.email;
  useEffect(() => { if (me) setEmail(me); }, [me]);
  if (!cart.count) return <Navigate to="/cart" replace />;
  const total = promo ? promo.total : cart.total;

  const apply = async () => {
    setErr(''); setPromo(null);
    try { setPromo(await api('/api/promo/validate', { email, items: cart.ids, code })); } catch (e) { setErr(e.message); }
  };
  const pay = async e => {
    e.preventDefault(); setBusy(true); setErr('');
    try {
      localStorage.setItem('email', email);
      const r = await api('/api/checkout', { email, items: cart.ids, promo: promo ? code : undefined, consent });
      cart.clear(); window.location.href = r.paymentUrl;
    } catch (e2) { setErr(e2.message === 'Failed to fetch' ? 'Сервер недоступен' : e2.message); setBusy(false); }
  };
  return (
    <div className="container-x py-10 sm:py-14">
      <h1 className="font-display text-3xl font-extrabold">{t('co.title')}</h1>
      <form onSubmit={pay} className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="card space-y-5 p-5 sm:p-6">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">{t('co.email')}</label>
            <input id="email" className="input" type="email" required autoComplete="email" value={email} onChange={e => { setEmail(e.target.value); setPromo(null); }} readOnly={!!me} placeholder="you@example.com" />
            <p className="mt-1.5 text-xs text-muted">{me ? `${t('co.signed')} ${me}` : t('co.emailHint')}</p>
          </div>
          <div>
            <label htmlFor="promo" className="mb-1.5 block text-sm font-semibold">{t('co.promo')}</label>
            <div className="flex gap-2"><input id="promo" className="input uppercase" value={code} onChange={e => { setCode(e.target.value); setPromo(null); }} placeholder="SMART-XXXXXX" /><button type="button" className="btn btn-ghost" onClick={apply} disabled={!code || !email}>{t('co.apply')}</button></div>
            {promo && <p className="mt-1.5 text-sm text-accent2">✔ −{promo.percent}% ({money(promo.discount)})</p>}
          </div>
          <label className="flex items-start gap-3 text-sm"><input type="checkbox" className="mt-1 h-4 w-4 accent-[var(--accent)]" checked={consent} onChange={e => setConsent(e.target.checked)} required />
            <span>{t('co.consent1')} <Link to="/offer" target="_blank" className="text-accent underline">{t('co.offer')}</Link> {t('co.and')} <Link to="/privacy" target="_blank" className="text-accent underline">{t('co.privacy')}</Link></span></label>
          <p className="rounded-xl bg-amber-400/15 p-3 text-xs leading-relaxed text-amber-700 dark:text-amber-200">{t('co.oneTime')}</p>
          {err && <p role="alert" className="rounded-xl bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-300">{err}</p>}
        </div>
        <aside className="card h-fit space-y-3 p-5 lg:sticky lg:top-24">
          {cart.items.map(p => <div key={p.id} className="flex justify-between gap-3 text-sm"><span className="line-clamp-2">{p.title}</span><span className="shrink-0 font-semibold">{money(p.priceRub)}</span></div>)}
          {promo && <div className="flex justify-between text-sm text-accent2"><span>{t('co.discount')}</span><span>−{money(promo.discount)}</span></div>}
          <div className="flex items-center justify-between border-t border-line pt-3 text-lg font-bold"><span>{t('cart.total')}</span><span className="font-display text-2xl">{money(total)}</span></div>
          <button className="btn btn-primary w-full" disabled={busy || !consent}>{busy ? t('co.paying') : t('co.pay')}</button>
          <p className="text-xs text-muted"><Ico name="lock" className="mr-1 inline h-4 w-4 -translate-y-px" />{t('co.secure')}</p>
        </aside>
      </form>
    </div>
  );
}
