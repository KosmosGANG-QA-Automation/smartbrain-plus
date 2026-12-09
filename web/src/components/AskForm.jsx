import { useRef, useState } from 'react';
import { useI18n } from '../lib/i18n.jsx';
import { api } from '../lib/api.js';
import { CONTACT } from '../data/site.js';

const T = {
  ru: { title: 'Не нашли свой вопрос?', sub: 'Напишите нам — ответим на вашу почту, обычно в течение дня.', name: 'Ваше имя', email: 'Ваша почта', msg: 'Ваш вопрос', send: 'Отправить вопрос', sending: 'Отправляем…', ok: 'Спасибо! Вопрос отправлен — ответ придёт на вашу почту.', bad: 'Проверьте имя, почту и текст вопроса.', attach: 'Прикрепить файл', attachHint: 'Скриншот или файл — до 3 шт., по 3 МБ', big: 'слишком большой файл (максимум 3 МБ)', many: 'Можно прикрепить не больше 3 файлов', mailNote: ' Вложения в этом режиме нужно приложить к письму вручную.', note: 'Отправляя вопрос, вы соглашаетесь с обработкой почты только для ответа.' },
  en: { title: "Can't find your question?", sub: 'Write to us — we will reply to your email, usually within a day.', name: 'Your name', email: 'Your email', msg: 'Your question', send: 'Send question', sending: 'Sending…', ok: 'Thanks! Your question was sent — the reply will come to your email.', bad: 'Please check your name, email and question.', attach: 'Attach a file', attachHint: 'Screenshot or file — up to 3, 3 MB each', big: 'file is too large (3 MB max)', many: 'You can attach up to 3 files', mailNote: ' In this mode please attach the files to the email manually.', note: 'We use your email only to reply to this question.' },
};
const field = 'w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25';

export default function AskForm() {
  const { lang } = useI18n(); const x = T[lang];
  const [f, setF] = useState({ name: '', email: '', message: '' }); const [files, setFiles] = useState([]); const pick = useRef(null); const [mailOnly, setMailOnly] = useState(false); const [st, setSt] = useState('idle'); const [err, setErr] = useState('');
  const on = k => e => setF(v => ({ ...v, [k]: e.target.value }));
  const addFiles = e => {
    const list = [...e.target.files]; e.target.value = ''; setErr('');
    const next = [...files];
    for (const f of list) {
      if (next.length >= 3) { setErr(x.many); break; }
      if (f.size > 3 * 1024 * 1024) { setErr(f.name + ': ' + x.big); continue; }
      next.push(f);
    }
    setFiles(next);
  };
  const toB64 = f => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1] || ''); r.onerror = no; r.readAsDataURL(f); });
  const submit = async e => {
    e.preventDefault(); setErr('');
    if (!f.name.trim() || !/^\S+@\S+\.\S+$/.test(f.email) || f.message.trim().length < 5) { setErr(x.bad); return; }
    setSt('sending');
    try { await api('/api/contact', { ...f, files: await Promise.all(files.map(async a => ({ name: a.name, data: await toB64(a) }))) }); setSt('ok'); }
    catch (er) {
      if (/Failed to fetch|NetworkError|Load failed/i.test(er.message) || /HTTP|404|50\d/.test(er.message)) {   // сервера нет (превью) — запасной путь через почтовую программу
        window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Вопрос с сайта от ' + f.name)}&body=${encodeURIComponent(f.message + '\n\n— ' + f.name + ' <' + f.email + '>')}`; setSt('ok'); setMailOnly(files.length > 0);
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
          ? <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-4 font-medium text-emerald-600 dark:text-emerald-400">{x.ok}{mailOnly && x.mailNote}</div>
          : <form onSubmit={submit} className="mt-6 grid gap-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <input className={field} placeholder={x.name} value={f.name} onChange={on('name')} maxLength={80} autoComplete="name" />
                <input className={field} type="email" placeholder={x.email} value={f.email} onChange={on('email')} autoComplete="email" />
              </div>
              <textarea className={field + ' min-h-32 resize-y'} placeholder={x.msg} value={f.message} onChange={on('message')} maxLength={3000} />
              <div>
                <input ref={pick} type="file" multiple hidden onChange={addFiles} accept="image/*,.pdf,.txt,.zip,.doc,.docx" />
                <button type="button" onClick={() => pick.current?.click()} className="inline-flex items-center gap-2 rounded-full border border-dashed border-line bg-bg px-4 py-2 text-sm font-medium text-muted transition hover:border-accent hover:text-accent">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m21.4 11.1-8.5 8.5a5.5 5.5 0 0 1-7.8-7.8l8.5-8.5a3.7 3.7 0 0 1 5.2 5.2l-8.5 8.5a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8" /></svg>{x.attach}
                </button>
                <span className="mt-2 block whitespace-nowrap text-xs text-muted sm:ml-3 sm:mt-0 sm:inline">{x.attachHint}</span>
                {files.length > 0 && <ul className="mt-3 flex flex-wrap gap-2">{files.map((a, i) => (
                  <li key={a.name + i} className="flex items-center gap-2 rounded-xl border border-line bg-bg py-1.5 pl-1.5 pr-2 text-xs">
                    {a.type.startsWith('image/') ? <img src={URL.createObjectURL(a)} alt="" className="h-8 w-8 rounded-lg object-cover" /> : <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent/15 text-[10px] font-bold text-accent">{(a.name.split('.').pop() || 'FILE').slice(0, 4).toUpperCase()}</span>}
                    <span className="max-w-40 truncate font-medium">{a.name}</span><span className="text-muted">{(a.size / 1024 > 1024 ? (a.size / 1048576).toFixed(1) + ' МБ' : Math.ceil(a.size / 1024) + ' КБ')}</span>
                    <button type="button" aria-label="remove" onClick={() => setFiles(files.filter((_, j) => j !== i))} className="grid h-5 w-5 place-items-center rounded-full text-muted hover:bg-red-500/15 hover:text-red-500">×</button>
                  </li>))}</ul>}
              </div>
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
