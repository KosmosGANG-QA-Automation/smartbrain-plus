import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useI18n } from '../lib/i18n.jsx';
import { api } from '../lib/api.js';
export default function MockPay() {
  const { id } = useParams(); const { t } = useI18n(); const nav = useNavigate(); const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  const ok = async () => { setBusy(true); try { const r = await api(`/api/mock/pay/${id}`, {}); nav(`/order/${id}?key=${r.key}`); } catch (e) { setErr(e.message); setBusy(false); } };
  return (
    <div className="container-x max-w-md py-20"><div className="card p-8 text-center">
      <span className="rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-700 dark:text-amber-300">TEST MODE</span>
      <h1 className="mt-4 font-display text-2xl font-extrabold">{t('mock.title')}</h1><p className="mt-2 text-sm text-muted">{t('mock.desc')}</p>
      {err && <p className="mt-3 text-sm text-red-500">{err}</p>}
      <button className="btn btn-primary mt-6 w-full" onClick={ok} disabled={busy}>{t('mock.ok')}</button>
      <Link to="/cart" className="btn btn-ghost mt-2 w-full">{t('mock.cancel')}</Link>
    </div></div>
  );
}
