import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../lib/i18n.jsx';
import { api } from '../lib/api.js';

export default function Account() {
  const { t, money, lang } = useI18n(); const [cfg, setCfg] = useState(null); const [email, setEmail] = useState(null); const [orders, setOrders] = useState([]); const btn = useRef(null); const [err, setErr] = useState('');
  const refresh = async () => { const me = await api('/api/me'); setEmail(me.email); setOrders(me.email ? await api('/api/my/orders') : []); };
  useEffect(() => { api('/api/config').then(setCfg).catch(() => setErr('Сервер недоступен')); refresh().catch(() => {}); }, []);
  useEffect(() => {
    if (!cfg?.googleClientId || email) return;
    const s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true;
    s.onload = () => { window.google.accounts.id.initialize({ client_id: cfg.googleClientId, callback: async r => { try { await api('/api/auth/google', { credential: r.credential }); refresh(); } catch (e) { setErr(e.message); } } });
      window.google.accounts.id.renderButton(btn.current, { theme: 'outline', size: 'large', locale: lang }); };
    document.body.appendChild(s); return () => s.remove();
  }, [cfg, email, lang]);
  const logout = async () => { await api('/api/auth/logout', {}); refresh(); };
  return (
    <div className="container-x max-w-3xl py-12 sm:py-16">
      <h1 className="font-display text-3xl font-extrabold">{t('acc.title')}</h1>
      {!email ? (
        <div className="card mt-8 p-6 text-center"><p className="text-muted">{t('acc.sub')}</p>
          {cfg?.googleClientId ? <div ref={btn} className="mt-5 flex justify-center" /> : <p className="mt-5 rounded-xl bg-amber-400/15 p-3 text-sm text-amber-700 dark:text-amber-200">{t('acc.notConfigured')}</p>}
          {err && <p className="mt-3 text-sm text-red-500">{err}</p>}</div>
      ) : (<>
        <div className="mt-6 flex items-center justify-between gap-3 text-sm"><span className="text-muted">{email}</span><button className="btn btn-ghost !py-2" onClick={logout}>{t('acc.logout')}</button></div>
        {orders.length === 0 ? <p className="py-16 text-center text-muted">{t('acc.empty')}</p> :
          <ul className="mt-6 space-y-3">{orders.map(o => <li key={o.id} className="card flex items-center justify-between gap-3 p-4"><div className="min-w-0"><div className="truncate font-semibold">{o.items.map(i => i.title).join(', ')}</div><div className="text-xs text-muted">{money(o.total)}</div></div><Link className="btn btn-primary !py-2 text-sm" to={`/order/${o.id}?key=${o.key}`}>{t('acc.open')}</Link></li>)}</ul>}
      </>)}
    </div>
  );
}
