import { Link } from 'react-router-dom';
import { useI18n } from '../lib/i18n.jsx';
import { SECTIONS } from '../data/sections.js';
import SectionCard from '../components/SectionCard.jsx';
import Reveal from '../components/Reveal.jsx';

export default function Hub() {
  const { t } = useI18n();
  return (
    <div className="container-x py-10 sm:py-14">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h1 className="font-display text-4xl font-extrabold sm:text-5xl">{t('nav.catalog')}</h1>
        <p className="mt-4 text-muted sm:text-lg">{t('hub.sub')}</p>
      </Reveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SECTIONS.map((s, i) => <Reveal className="h-full" key={s.id} delay={(i % 3) * .05}><SectionCard s={s} /></Reveal>)}
      </div>
      <div className="mt-10 text-center"><Link to="/catalog" className="btn btn-ghost">{t('hub.all')} →</Link></div>
    </div>
  );
}
