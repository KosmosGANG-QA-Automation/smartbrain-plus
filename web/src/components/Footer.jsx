import { Link } from 'react-router-dom';
import { useI18n } from '../lib/i18n.jsx';
import { Logo } from './Header.jsx';
import { CONTACT } from '../data/site.js';

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-24 border-t border-line bg-bg2">
      <div className="container-x grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2"><Logo /><p className="mt-4 max-w-sm text-sm text-muted">{t('f.about')}</p></div>
        <div>
          <h3 className="mb-3 text-sm font-bold">{t('nav.catalog')}</h3>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link className="hover:text-accent" to="/catalog?cat=programming">{t('nav.catalog')} · Programming</Link></li>
            <li><Link className="hover:text-accent" to="/catalog?cat=design">Design</Link></li>
            <li><Link className="hover:text-accent" to="/catalog?cat=cybersecurity">Cybersecurity</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold">{t('f.docs')}</h3>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link className="hover:text-accent" to="/offer">{t('f.offer')}</Link></li>
            <li><Link className="hover:text-accent" to="/privacy">{t('f.privacy')}</Link></li>
            <li><a className="hover:text-accent" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li><a className="hover:text-accent" href={CONTACT.telegram} target="_blank" rel="noreferrer">Telegram</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-muted">
        © {new Date().getFullYear()} Умный мозг Плюс. {t('f.rights')} · {t('f.pay')}: СБП · SberPay · T-Pay · Visa/Mir
      </div>
    </footer>
  );
}
