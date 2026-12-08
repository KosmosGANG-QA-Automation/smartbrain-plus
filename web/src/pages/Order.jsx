import { useEffect, useState, useCallback } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useI18n } from '../lib/i18n.jsx';
import { api, downloadUrl } from '../lib/api.js';
import { Ico } from '../components/coverArt.jsx';

export default function Order() {
  const { id } = useParams(); const [sp] = useSearchParams(); const key = sp.get('key') || '';
  const { t, money, lang } = useI18n(); const [o, setO] = useState(null); const [err, setErr] = useState('');
  const load = useCallback(() => api(`/api/orders/${id}?key=${encodeURIComponent(key)}`).then(setO).catch(e => setErr(e.message)), [id, key]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { if (o?.status !== 'pending') return; const i = setInterval(load, 3000); return () => clearInterval(i); }, [o?.status, load]);
  // после клика «Скачать» ссылка гаснет — перезагружаем статус чуть позже
  const afterClick = () => setTimeout(load, 2500);

  if (err) return <div className="container-x py-24 text-center"><p className="text-muted">{t('ord.notfound')}</p><Link to="/" className="btn btn-primary mt-6">{t('back')}</Link></div>;
  if (!o) return <div className="container-x py-24 text-center text-muted">{t('loading')}</div>;
  return (
    <div className="container-x max-w-3xl py-12 sm:py-16">
      {o.status === 'pending' ? (
        <div className="card p-8 text-center"><div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-line border-t-accent" /><h1 className="font-display text-2xl font-extrabold">{t('ord.pending')}</h1><p className="mt-2 text-muted">{t('ord.pendingSub')}</p></div>
      ) : (<>
        <div className="text-center"><div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-accent2/15 text-3xl text-accent2">✔</div>
          <h1 className="font-display text-3xl font-extrabold">{t('ord.paid')}</h1><p className="mt-2 text-muted">{t('ord.paidSub')} <b>{o.email}</b></p></div>
        {o.bonusPromo && <div className="card mt-8 border-accent bg-accent/5 p-5 text-center"><p className="text-sm"><Ico name="gift" className="mr-1.5 inline h-5 w-5 -translate-y-0.5" />{t('ord.gift')} {o.bonusPromo.percent}%</p><p className="mt-2 select-all font-display text-2xl font-extrabold tracking-wider text-accent">{o.bonusPromo.code}</p><p className="mt-1 text-xs text-muted">{t('ord.giftExp')} {new Date(o.bonusPromo.expires_at).toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'en-US')}</p></div>}
        <ul className="card mt-8 divide-y divide-line">
          {o.files.map(f => (
            <li key={f.token} className="flex items-center justify-between gap-3 p-4">
              <div className="min-w-0"><div className="truncate font-semibold">{f.title}</div><div className="text-xs text-muted">PDF</div></div>
              {f.state === 'ready'
                ? <a className="btn btn-primary !py-2 text-sm" href={downloadUrl(f.token)} onClick={afterClick}>{t('ord.download')} ↓</a>
                : <span className="rounded-full bg-line px-3 py-1.5 text-xs font-semibold text-muted">{t('ord.used')}</span>}
            </li>))}
        </ul>
        <p className="mt-5 rounded-xl bg-amber-400/15 p-4 text-sm text-amber-700 dark:text-amber-200"><Ico name="alert" className="mr-2 inline h-5 w-5 -translate-y-0.5" />{t('ord.warn')}</p>
        <div className="mt-6 text-center text-sm text-muted">{t('cart.total')}: {money(o.total)}</div>
      </>)}
    </div>
  );
}
