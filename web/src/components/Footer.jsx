import { Link } from 'react-router-dom';
import catalog from '../data/catalog.json';
import { useI18n } from '../lib/i18n.jsx';
import { Logo } from './Header.jsx';
import { onMailClick } from '../lib/mail.js';
import { CONTACT, SELLER } from '../data/site.js';

export default function Footer() {
  const { t, lang } = useI18n();
  return (
    <footer className="mt-24 border-t border-line bg-bg2">
      <div className="container-x grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2"><Logo hideIcon /><p className="mt-4 max-w-sm text-sm text-muted">{t('f.about')}</p></div>
        <div>
          <h3 className="mb-3 text-sm font-bold"><Link to="/courses" className="hover:text-accent">{t('nav.catalog')}</Link></h3>
          <ul className="space-y-2 text-sm text-muted">
            {catalog.categories.map(c => <li key={c.id}><Link className="hover:text-accent" to={`/catalog?cat=${c.id}`}>{c[lang]}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold">{t('f.docs')}</h3>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link className="hover:text-accent" to="/offer">{t('f.offer')}</Link></li>
            <li><Link className="hover:text-accent" to="/privacy">{t('f.privacy')}</Link></li>
            <li><a className="hover:text-accent" href={`mailto:${CONTACT.email}`} onClick={onMailClick(CONTACT.email)}>{CONTACT.email}</a></li>
            <li><a className="hover:text-accent" href={CONTACT.telegram} target="_blank" rel="noreferrer">Telegram @SmartBrainPlus</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-muted">
        © {new Date().getFullYear()} Smart Brain Plus. {t('f.rights')} · {t('f.pay')}: СБП · SberPay · T-Pay · Visa/Mir
        <div className="mt-1">{lang === 'ru' ? `Самозанятый ${SELLER.name}, ИНН ${SELLER.inn}` : `Self-employed: Maksim A. Kosov, INN ${SELLER.inn}`}</div>
      </div>
    </footer>
  );
}
