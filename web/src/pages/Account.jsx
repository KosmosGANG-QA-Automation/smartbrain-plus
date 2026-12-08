import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../lib/i18n.jsx';
import { api } from '../lib/api.js';
import { useAuth, GoogleButton } from '../lib/auth.jsx';

export default function Account() {
  const { t, money, lang } = useI18n(); const { user, serverOk, signOut } = useAuth(); const [orders, setOrders] = useState([]); const [err, setErr] = useState('');
  useEffect(() => { if (user && serverOk) api('/api/my/orders').then(setOrders).catch(() => {}); }, [user, serverOk]);
  return (
    <div className="container-x max-w-3xl py-12 sm:py-16">
      <h1 className="font-display text-3xl font-extrabold">{t('acc.title')}</h1>
      {!user ? (
        <div className="card mt-8 p-6 text-center"><p className="text-muted">{t('acc.sub')}</p>
          <div className="mt-5"><GoogleButton lang={lang} onError={setErr} /></div>
          {err && <p role="alert" className="mt-3 text-sm text-red-500">{err}</p>}</div>
      ) : (<>
        <div className="card mt-6 flex items-center gap-4 p-4">
          {user.picture ? <img src={user.picture} alt="" referrerPolicy="no-referrer" className="h-12 w-12 rounded-full" /> : <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-lg font-bold text-accent-fg">{user.email[0].toUpperCase()}</span>}
          <div className="min-w-0 flex-1"><div className="truncate font-semibold">{user.name || user.email}</div><div className="truncate text-sm text-muted">{user.email}</div></div>
          <button className="btn btn-ghost !py-2" onClick={signOut}>{t('acc.logout')}</button>
        </div>
        {!serverOk && <p className="mt-4 rounded-xl bg-amber-400/15 p-3 text-sm text-amber-700 dark:text-amber-200">{t('acc.noServer')}</p>}
        {serverOk && (orders.length === 0 ? <p className="py-16 text-center text-muted">{t('acc.empty')}</p> :
          <ul className="mt-6 space-y-3">{orders.map(o => <li key={o.id} className="card flex items-center justify-between gap-3 p-4"><div className="min-w-0"><div className="truncate font-semibold">{o.items.map(i => i.title).join(', ')}</div><div className="text-xs text-muted">{money(o.total)}</div></div><Link className="btn btn-primary !py-2 text-sm" to={`/order/${o.id}?key=${o.key}`}>{t('acc.open')}</Link></li>)}</ul>)}
      </>)}
    </div>
  );
}
