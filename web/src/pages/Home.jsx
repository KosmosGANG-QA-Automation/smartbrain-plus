import { Link } from 'react-router-dom';
import catalog from '../data/catalog.json';
import packs from '../data/packContents.json';
import { useI18n } from '../lib/i18n.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Reveal from '../components/Reveal.jsx';
import Reviews from '../components/Reviews.jsx';
import Faq from '../components/Faq.jsx';

const catIcons = { programming: '</>', design: '✦', cybersecurity: '⛨' };
const catHue = { programming: 265, design: 330, cybersecurity: 160 };

export default function Home() {
  const { t, lang } = useI18n();
  const packList = catalog.products.filter(p => p.type === 'pack');
  const books = Object.values(packs).flat().length + catalog.products.filter(p => p.type === 'single').length;
  const stats = [[catalog.products.length, t('stats.courses')], [books, t('stats.books')], ['СБП', t('stats.pay')], ['0 сек', t('stats.instant')]];
  return (
    <>
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-accent/25 blur-[90px]" />
          <div className="absolute -right-24 top-24 h-[380px] w-[380px] rounded-full bg-accent2/25 blur-[90px]" />
        </div>
        <div className="container-x py-16 text-center sm:py-24">
          <Reveal><span className="inline-block rounded-full border border-line bg-card px-4 py-1.5 text-xs font-semibold text-muted sm:text-sm">{t('hero.badge')}</span></Reveal>
          <Reveal delay={.05} as="h1" className="mx-auto mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl">
            {t('hero.title1')} <span className="gradient-text">{t('hero.title2')}</span>
          </Reveal>
          <Reveal delay={.1} as="p" className="mx-auto mt-6 max-w-2xl text-base text-muted sm:text-lg">{t('hero.sub')}</Reveal>
          <Reveal delay={.15} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/catalog" className="btn btn-primary w-full sm:w-auto">{t('hero.cta')} →</Link>
            <a href="#how" className="btn btn-ghost w-full sm:w-auto">{t('hero.cta2')}</a>
          </Reveal>
          <Reveal delay={.2} className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map(([n, l]) => <div key={l} className="card px-3 py-4"><div className="font-display text-2xl font-extrabold gradient-text">{n}</div><div className="mt-1 text-xs text-muted">{l}</div></div>)}
          </Reveal>
        </div>
      </section>

      <section className="container-x mt-8">
        <Reveal className="mb-8 text-center"><h2 className="font-display text-3xl font-extrabold">{t('home.cats')}</h2><p className="mt-2 text-muted">{t('home.catsSub')}</p></Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {catalog.categories.map((c, i) => (
            <Reveal key={c.id} delay={i * .06}>
              <Link to={`/catalog?cat=${c.id}`} className="card group relative block h-full overflow-hidden p-6 transition-transform hover:-translate-y-1">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl font-display text-lg font-extrabold text-white" style={{ background: `linear-gradient(135deg, hsl(${catHue[c.id]} 80% 55%), hsl(${catHue[c.id] + 50} 75% 40%))` }}>{catIcons[c.id]}</div>
                <h3 className="font-display text-xl font-bold">{c[lang]}</h3>
                <p className="mt-2 text-sm text-muted">{lang === 'ru' ? c.ruDesc : c.enDesc}</p>
                <span className="mt-5 inline-block text-sm font-semibold text-accent">{t('home.explore')} <span className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x mt-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div><h2 className="font-display text-3xl font-extrabold">{t('home.packs')}</h2><p className="mt-2 text-muted">{t('home.packsSub')}</p></div>
          <Link to="/catalog" className="btn btn-ghost">{t('home.all')} →</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {packList.map((p, i) => <Reveal key={p.id} delay={(i % 3) * .05}><ProductCard p={p} /></Reveal>)}
        </div>
      </section>

      <section id="how" className="container-x mt-24 scroll-mt-24">
        <h2 className="mb-8 text-center font-display text-3xl font-extrabold">{t('home.how')}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map(n => (
            <Reveal key={n} delay={n * .05} className="card relative p-6">
              <span className="font-display text-5xl font-extrabold text-accent/20">0{n}</span>
              <h3 className="mt-2 font-display text-lg font-bold">{t(`how.${n}t`)}</h3>
              <p className="mt-2 text-sm text-muted">{t(`how.${n}d`)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x mt-24">
        <h2 className="mb-8 text-center font-display text-3xl font-extrabold">{t('why.title')}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map(n => <Reveal key={n} delay={n * .04} className="card p-5"><h3 className="font-display font-bold">{t(`why.${n}t`)}</h3><p className="mt-2 text-sm text-muted">{t(`why.${n}d`)}</p></Reveal>)}
        </div>
      </section>

      <Reviews />
      <section className="container-x mt-24"><h2 className="mb-8 text-center font-display text-3xl font-extrabold">{t('faq.title')}</h2><Faq /></section>
    </>
  );
}
