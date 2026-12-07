import { Link } from 'react-router-dom';
import { useI18n } from '../lib/i18n.jsx';
export default function NotFound() {
  const { t } = useI18n();
  return <div className="container-x py-24 text-center"><div className="font-display text-7xl font-extrabold gradient-text">404</div><h1 className="mt-4 font-display text-2xl font-bold">{t('404.title')}</h1><p className="mt-2 text-muted">{t('404.sub')}</p><Link to="/" className="btn btn-primary mt-8">{t('back')}</Link></div>;
}
