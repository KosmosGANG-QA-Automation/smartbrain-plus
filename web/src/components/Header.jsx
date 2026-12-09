import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useI18n } from '../lib/i18n.jsx';
import { useTheme } from '../lib/theme.jsx';
import { useCart } from '../lib/cart.jsx';
import { useAuth } from '../lib/auth.jsx';

export const Logo = ({ hideIconOnMobile }) => (
  <span className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight">
    <img src={`${import.meta.env.BASE_URL}logo.png`} alt="" width="36" height="36" className={`h-9 w-9 object-contain ${hideIconOnMobile ? "hidden md:block" : ""}`} />
    <span>Smart Brain <span className="gradient-text">Plus</span></span>
  </span>
);
const Icon = ({ d }) => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;

export default function Header() {
  const { t, lang, toggleLang } = useI18n(); const { dark, toggle } = useTheme(); const { count } = useCart(); const { user } = useAuth(); const [open, setOpen] = useState(false); const { pathname } = useLocation(); const inCourses = /^\/(catalog|course\/)/.test(pathname);
  const links = [['/', t('nav.home')], ['/courses', t('nav.catalog')], ['/faq', t('nav.faq')], ['/contact', t('nav.contact')]];
  const cls = ({ isActive }) => `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive ? 'text-accent' : 'text-muted hover:text-fg'}`;
  const ib = 'grid h-10 w-10 place-items-center rounded-xl border border-line bg-card transition-colors hover:border-accent';
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between gap-3">
        <Link to="/" aria-label="Smart Brain Plus" onClick={() => { if (pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" }); setOpen(false); }}><Logo /></Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map(([to, l]) => <NavLink key={to} to={to} end={to === '/'} className={o => cls({ isActive: o.isActive || (to === '/courses' && inCourses) })}>{l}</NavLink>)}
        </nav>
        <div className="flex items-center gap-2">
          <button className="hidden h-10 items-center rounded-xl border border-line bg-card px-3 text-sm font-semibold hover:border-accent sm:flex" onClick={toggleLang} aria-label={t('nav.lang')} title={t('nav.lang')}>{lang === 'ru' ? 'RU' : 'EN'}</button>
          <button className={ib} onClick={toggle} aria-label={t('nav.theme')}>
            <Icon d={dark ? 'M12 3v2m0 14v2M5 12H3m18 0h-2M6.3 6.3 5 5m14 14-1.3-1.3M6.3 17.7 5 19M19 5l-1.3 1.3M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8' : 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z'} />
          </button>
          <Link to="/account" className={ib + ' hidden sm:grid'} aria-label={t('nav.account')}>{user?.picture ? <img src={user.picture} alt="" referrerPolicy="no-referrer" className="h-8 w-8 rounded-full" /> : <Icon d="M20 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8" />}</Link>
          <Link to="/cart" className={ib + ' relative'} aria-label={t('nav.cart')}>
            <Icon d="M6 6h15l-1.5 9h-12zM6 6 5 3H2m6 17a1 1 0 1 0 0 .01M18 20a1 1 0 1 0 0 .01" />
            {count > 0 && <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold text-accent-fg">{count}</span>}
          </Link>
          <button className={ib + ' md:hidden'} onClick={() => setOpen(o => !o)} aria-label={t('nav.menu')} aria-expanded={open}><Icon d={open ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} /></button>
        </div>
      </div>
      {open && (
        <nav className="container-x flex flex-col gap-1 pb-4 md:hidden" onClick={() => setOpen(false)}>
          {[...links, ['/account', t('nav.account')]].map(([to, l]) => <NavLink key={to} to={to} end={to === '/'} className={cls}>{l}</NavLink>)}
          <button className="rounded-lg px-3 py-2 text-left text-sm font-medium text-muted" onClick={toggleLang}>{lang === 'ru' ? 'Язык: Русский' : 'Language: English'}</button>
        </nav>
      )}
    </header>
  );
}
