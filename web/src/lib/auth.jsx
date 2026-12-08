import { useI18n } from './i18n.jsx';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { api } from './api.js';
const Ctx = createContext();
export const useAuth = () => useContext(Ctx);
export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

const decode = jwt => { // только для показа имени/аватара; доверять можно лишь серверной проверке
  const b = jwt.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
  return JSON.parse(decodeURIComponent(escape(atob(b))));
};
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('user') || 'null'); } catch { return null; } });
  const [serverOk, setServerOk] = useState(false);
  useEffect(() => { if (user) try { localStorage.setItem('user', JSON.stringify(user)); } catch {} else localStorage.removeItem('user'); }, [user]);
  useEffect(() => { api('/api/me').then(r => { setServerOk(true); if (r.email) setUser(u => u?.email === r.email ? u : { email: r.email }); else if (user) setUser(null); }).catch(() => {}); /* eslint-disable-next-line */ }, []);

  const signIn = useCallback(async credential => {
    const p = decode(credential);
    if (p.aud !== GOOGLE_CLIENT_ID || !p.email_verified) throw new Error('Не удалось войти через Google');
    const profile = { email: String(p.email).toLowerCase(), name: p.name, picture: p.picture };
    try { await api('/api/auth/google', { credential }); setServerOk(true); } catch (e) { if (e.message !== 'Failed to fetch' && !/Ошибка запроса|Not Found|Unexpected/.test(e.message)) { /* сервер ответил отказом */ if (/войти/.test(e.message)) throw e; } }
    setUser(profile); return profile;
  }, []);
  const signOut = useCallback(async () => { try { await api('/api/auth/logout', {}); } catch {} setUser(null); try { window.google?.accounts.id.disableAutoSelect(); } catch {} }, []);
  return <Ctx.Provider value={{ user, serverOk, signIn, signOut }}>{children}</Ctx.Provider>;
}

// Кнопка «Войти через Google»: видимая — наша, в стиле сайта; настоящая кнопка Google (GIS) лежит поверх и невидима, но принимает клик
export function GoogleButton({ lang, onError }) {
  const ref = useRef(null); const { signIn } = useAuth(); const { t } = useI18n();
  const cb = useRef(); cb.current = { signIn, onError };
  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return;
    let dead = false;
    const init = () => { if (dead) return; window.google.accounts.id.initialize({ client_id: GOOGLE_CLIENT_ID, callback: r => cb.current.signIn(r.credential).catch(e => cb.current.onError?.(e.message)) });
      ref.current.innerHTML = ''; window.google.accounts.id.renderButton(ref.current, { type: 'standard', size: 'large', text: 'signin_with', locale: lang, width: 300 }); };
    if (window.google?.accounts?.id) { init(); return () => { dead = true; }; }
    let s = document.querySelector('script[data-gsi]');
    if (!s) { s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.dataset.gsi = '1'; document.body.appendChild(s); }
    s.addEventListener('load', init); return () => { dead = true; s.removeEventListener('load', init); };
  }, [lang]);
  return (
    <div className="group relative mx-auto h-11 w-[300px] max-w-full">
      <div className="pointer-events-none flex h-full items-center justify-center gap-3 rounded-2xl border border-line bg-card font-semibold transition-all group-hover:border-accent group-hover:shadow-lg group-hover:shadow-accent/10 group-active:scale-[.98]">
        <svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3A12 12 0 1 1 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7A20 20 0 1 0 44 24c0-1.3-.1-2.7-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8A12 12 0 0 1 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7A20 20 0 0 0 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A12 12 0 0 1 12.7 28l-6.5 5A20 20 0 0 0 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.700-.4-3.900z"/></svg>
        {t('co.signin')}
      </div>
      <div ref={ref} className="absolute inset-0 overflow-hidden rounded-2xl opacity-[0.01] [&_iframe]:!h-11 [&>div]:!h-11" style={{ colorScheme: 'light' }} />
    </div>
  );
}
