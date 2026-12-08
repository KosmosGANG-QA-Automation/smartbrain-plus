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

// Кнопка «Войти через Google» (Google Identity Services)
export function GoogleButton({ lang, onError }) {
  const ref = useRef(null); const { signIn } = useAuth();
  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return;
    const init = () => { window.google.accounts.id.initialize({ client_id: GOOGLE_CLIENT_ID, callback: r => signIn(r.credential).catch(e => onError?.(e.message)) });
      window.google.accounts.id.renderButton(ref.current, { theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with', locale: lang, width: 280 }); };
    if (window.google?.accounts?.id) { init(); return; }
    const s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.onload = init; document.body.appendChild(s);
  }, [lang, signIn, onError]);
  return <div ref={ref} className="flex min-h-[44px] justify-center" />;
}
