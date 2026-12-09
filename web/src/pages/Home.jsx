import { Link } from 'react-router-dom';
import catalog from '../data/catalog.json';
import packs from '../data/packContents.json';
import { useI18n } from '../lib/i18n.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Reveal from '../components/Reveal.jsx';
import Reviews from '../components/Reviews.jsx';
import Faq from '../components/Faq.jsx';
import SectionCard from '../components/SectionCard.jsx';
import { SECTIONS } from '../data/sections.js';
import { Ico } from '../components/coverArt.jsx';
import getFile from '../assets/icons/get-file.jpg';
import getBolt from '../assets/icons/get-bolt.jpg';
import getReceipt from '../assets/icons/get-receipt.jpg';
import getInfinity from '../assets/icons/get-infinity.jpg';
const GET_IMG = { file: getFile, bolt: getBolt, receipt: getReceipt, infinity: getInfinity };
const Hl = ({ children }) => <span className="bg-gradient-to-r from-accent to-accent2 bg-clip-text text-transparent">{children}</span>;


export default function Home() {
  const { t, lang } = useI18n();
  const packList = catalog.products.filter(p => p.type === 'pack');
  const books = Object.values(packs).flat().length + catalog.products.filter(p => p.type === 'single').length;
  const stats = [[catalog.products.length, t('stats.courses')], [books, t('stats.books')], ['−15%', t('stats.pay')], ['24/7', t('stats.instant')]];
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
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{SECTIONS.map((s, i) => <Reveal className="h-full" key={s.id} delay={(i % 3) * .05}><SectionCard s={s} /></Reveal>)}</div>
      </section>

      <section className="container-x mt-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div><h2 className="font-display text-3xl font-extrabold">{t('home.packs')}</h2><p className="mt-2 text-muted">{t('home.packsSub')}</p></div>
          <Link to="/catalog" className="btn btn-ghost">{t('home.all')} →</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {packList.map((p, i) => <Reveal className="h-full" key={p.id} delay={(i % 3) * .05}><ProductCard p={p} /></Reveal>)}
        </div>
      </section>

      
      <section className="container-x mt-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div><h2 className="font-display text-3xl font-extrabold">{t('home.singles')}</h2><p className="mt-2 text-muted">{t('home.singlesSub')}</p></div>
          <Link to="/catalog?type=single" className="btn btn-ghost">{t('home.all')} →</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {catalog.products.filter(p => p.type === 'single').slice(0, 8).map((p, i) => <Reveal className="h-full" key={p.id} delay={(i % 4) * .05}><ProductCard p={p} /></Reveal>)}
        </div>
      </section>

      <section id="how" className="container-x mt-24 scroll-mt-24">
        <h2 className="mb-8 text-center font-display text-3xl font-extrabold">{t('home.how')}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map(n => (
            <Reveal key={n} delay={n * .05} className="card relative overflow-hidden p-6"><div aria-hidden className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-accent/10 blur-2xl" />
              <span className="inline-grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent2 font-display text-2xl font-extrabold text-accent-fg shadow-lg shadow-accent/30">0{n}</span>
              <h3 className="mt-4 font-display text-lg font-bold">{t(`how.${n}t`)}</h3>
              <p className="mt-2 text-sm text-muted">{t(`how.${n}d`)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x mt-24">
        <h2 className="mb-8 text-center font-display text-3xl font-extrabold">{lang === 'ru' ? <>Почему <Hl>«Умный мозг Плюс»</Hl></> : <>Why <Hl>Smart Brain Plus</Hl></>}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map(n => <Reveal key={n} delay={n * .04} className="card p-5"><h3 className="font-display font-bold">{t(`why.${n}t`)}</h3><p className="mt-2 text-sm text-muted">{t(`why.${n}d`)}</p></Reveal>)}
        </div>
      </section>


      <section className="container-x mt-24">
        <h2 className="mb-8 text-center font-display text-3xl font-extrabold">{lang === 'ru' ? <>Что вы <Hl>получаете</Hl></> : <>What you <Hl>get</Hl></>}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {['file', 'bolt', 'receipt', 'infinity'].map((e, i) => { const n = i + 1; return (
            <Reveal key={e} delay={n * .05} className="card group overflow-hidden text-center">
              <div className="bg-[#0f1424]"><img src={GET_IMG[e]} alt="" loading="lazy" className="aspect-[273/286] w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
              <div className="px-5 pb-6 pt-4"><h3 className="font-display text-lg font-bold">{t(`get.${n}t`)}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{t(`get.${n}d`)}</p></div>
            </Reveal>); })}
        </div>
      </section>

      <section className="container-x mt-24">
        <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-accent2 p-8 text-center text-accent-fg sm:p-12">
          <div aria-hidden className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-white/20 blur-3xl" />
          <h2 className="relative mx-auto max-w-2xl font-display text-2xl font-extrabold sm:text-4xl">🎁 {t('cta.title')}</h2>
          <p className="relative mx-auto mt-3 max-w-xl opacity-90">{t('cta.sub')}</p>
          <Link to="/catalog?type=pack" className="btn relative mt-7 bg-white !text-slate-900 shadow-xl">{t('cta.btn')} →</Link>
        </Reveal>
      </section>

      <Reviews />
      <section className="container-x mt-24"><h2 className="mb-8 text-center font-display text-3xl font-extrabold">{t('faq.title')}</h2><Faq limit={5} /><div className="mt-6 text-center"><Link to="/faq" className="btn btn-ghost">{t('faq.all')} →</Link></div></section>
    </>
  );
}
