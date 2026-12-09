import { useState } from 'react';
import { useI18n } from '../lib/i18n.jsx';
import { api } from '../lib/api.js';
import { CONTACT } from '../data/site.js';

const T = {
  ru: { title: 'Не нашли свой вопрос?', sub: 'Напишите нам — ответим на вашу почту, обычно в течение дня.', name: 'Ваше имя', email: 'Ваша почта', msg: 'Ваш вопрос', send: 'Отправить вопрос', sending: 'Отправляем…', ok: 'Спасибо! Вопрос отправлен — ответ придёт на вашу почту.', bad: 'Проверьте имя, почту и текст вопроса.', note: 'Отправляя вопрос, вы соглашаетесь с обработкой почты только для ответа.' },
  en: { title: "Can't find your question?", sub: 'Write to us — we will reply to your email, usually within a day.', name: 'Your name', email: 'Your email', msg: 'Your question', send: 'Send question', sending: 'Sending…', ok: 'Thanks! Your question was sent — the reply will come to your email.', bad: 'Please check your name, email and question.', note: 'We use your email only to reply to this question.' },
};
const field = 'w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25';

export default function AskForm() {
  const { lang } = useI18n(); const x = T[lang];
  const [f, setF] = useState({ name: '', email: '', message: '' }); const [st, setSt] = useState('idle'); const [err, setErr] = useState('');
  const on = k => e => setF(v => ({ ...v, [k]: e.target.value }));
  const submit = async e => {
    e.preventDefault(); setErr('');
    if (!f.name.trim() || !/^\S+@\S+\.\S+$/.test(f.email) || f.message.trim().length < 5) { setErr(x.bad); return; }
    setSt('sending');
    try { await api('/api/contact', f); setSt('ok'); }
    catch (er) {
      if (/Failed to fetch|NetworkError|Load failed/i.test(er.message) || /HTTP|404|50\d/.test(er.message)) {   // сервера нет (превью) — запасной путь через почтовую программу
        window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Вопрос с сайта от ' + f.name)}&body=${encodeURIComponent(f.message + '\n\n— ' + f.name + ' <' + f.email + '>')}`; setSt('ok');
      } else { setErr(er.message || x.bad); setSt('idle'); }
    }
  };
  return (
    <div className="relative mx-auto mt-12 max-w-3xl overflow-hidden rounded-3xl border border-line bg-bg2 p-6 sm:p-8">
      <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
      <div className="relative">
        <h2 className="font-display text-2xl font-extrabold">{x.title}</h2>
        <p className="mt-2 text-muted">{x.sub}</p>
        {st === 'ok'
          ? <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-4 font-medium text-emerald-600 dark:text-emerald-400">{x.ok}</div>
          : <form onSubmit={submit} className="mt-6 grid gap-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <input className={field} placeholder={x.name} value={f.name} onChange={on('name')} maxLength={80} autoComplete="name" />
                <input className={field} type="email" placeholder={x.email} value={f.email} onChange={on('email')} autoComplete="email" />
              </div>
              <textarea className={field + ' min-h-32 resize-y'} placeholder={x.msg} value={f.message} onChange={on('message')} maxLength={3000} />
              {err && <p className="text-sm font-medium text-red-500">{err}</p>}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="max-w-sm text-xs text-muted">{x.note}</p>
                <button className="btn btn-primary" disabled={st === 'sending'}>{st === 'sending' ? x.sending : x.send}</button>
              </div>
            </form>}
      </div>
    </div>
  );
}
