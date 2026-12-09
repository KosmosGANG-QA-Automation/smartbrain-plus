import { Link } from 'react-router-dom';
import { useI18n } from '../lib/i18n.jsx';
import { CONTACT } from '../data/site.js';
import { onMailClick } from '../lib/mail.js';
import AskForm from './AskForm.jsx';
import Reveal from './Reveal.jsx';

const Svg = ({ children }) => <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;
const MailI = () => <Svg><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 8 8 6 8-6" /></Svg>;
const TgI = () => <Svg><path d="M21 4 3 11l5 2 2 6 3-4 5 4z" /><path d="m8 13 9-6" /></Svg>;
const CardI = () => <Svg><rect x="3" y="6" width="18" height="12" rx="3" /><path d="M3 10h18M7 15h3" /></Svg>;
const DlI = () => <Svg><path d="M12 4v11m0 0-4-4m4 4 4-4M5 19h14" /></Svg>;
const BookI = () => <Svg><path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /><path d="M5 17a3 3 0 0 1 3-3h10" /></Svg>;
const GiftI = () => <Svg><rect x="3" y="8" width="18" height="4" rx="1" /><path d="M5 12v8h14v-8M12 8v12M12 8c-2 0-4-1-4-3a2 2 0 0 1 4 0c0-2 4-2 4 0 0 2-2 3-4 3z" /></Svg>;

const T = {
  ru: {
    lead: 'Мы на связи, когда нужна помощь с выбором курса, оплатой или скачиванием файлов. Напишите удобным способом — ответим лично.',
    mail: 'Написать на почту', mailD: 'Подходит для подробных вопросов и скриншотов. Ответим на ту же почту.', tg: 'Написать в Telegram', tgD: 'Быстрый вариант для коротких вопросов и уточнений.', open: 'Открыть',
    helpT: 'С чем мы поможем', help: [
      ['Выбор курса', 'Подскажем, с какого пака или книги начать под вашу задачу и уровень.', BookI],
      ['Оплата и чек', 'Разберёмся, если платёж не прошёл, нужен чек или есть вопрос по ЮKassa.', CardI],
      ['Скачивание файлов', 'Ссылки одноразовые — если загрузка оборвалась, поможем получить файл снова.', DlI],
      ['Промокод и скидки', 'Расскажем, как получить и применить промокод на 15% за первый пак.', GiftI],
    ],
    tipsT: 'Чтобы ответить быстрее', tips: ['Укажите почту, на которую оформляли заказ.', 'Напишите номер заказа, если он у вас есть.', 'Опишите, что именно произошло, и приложите скриншот.'],
    faq1: 'Возможно, ответ уже есть', faq2: 'Откройте раздел «Вопросы» — там собраны самые частые вопросы с ответами.', faqBtn: 'Читать вопросы и ответы',
  },
  en: {
    lead: 'We are here when you need help choosing a course, paying, or downloading files. Write to us the way you prefer — we reply personally.',
    mail: 'Write by email', mailD: 'Best for detailed questions and screenshots. We reply to the same address.', tg: 'Write on Telegram', tgD: 'A quick way for short questions and clarifications.', open: 'Open',
    helpT: 'How we can help', help: [
      ['Choosing a course', 'We will suggest which pack or book to start with for your goal and level.', BookI],
      ['Payment and receipt', 'We will sort it out if a payment failed, you need a receipt or have a YooKassa question.', CardI],
      ['Downloading files', 'Links are one-time — if a download was interrupted, we will help you get the file again.', DlI],
      ['Promo code and discounts', 'We will explain how to get and use the 15% promo code for your first pack.', GiftI],
    ],
    tipsT: 'To get a faster reply', tips: ['Mention the email you placed the order with.', 'Add the order number if you have it.', 'Describe what exactly happened and attach a screenshot.'],
    faq1: 'The answer may already be there', faq2: 'Open the FAQ — the most common questions are answered there.', faqBtn: 'Read questions and answers',
  },
};

export default function ContactPage() {
  const { lang } = useI18n(); const x = T[lang];
  const Big = ({ href, ext, icon, title, desc, line, onClick }) => (
    <a href={href} onClick={onClick} target={ext ? '_blank' : undefined} rel="noreferrer" className="card group relative flex flex-col gap-3 overflow-hidden p-6 transition-all hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl hover:shadow-accent/10">
      <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/15 blur-2xl" />
      <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent2 text-accent-fg shadow-lg shadow-accent/25">{icon}</span>
      <h3 className="relative font-display text-lg font-bold">{title}</h3>
      <p className="relative text-sm leading-relaxed text-muted">{desc}</p>
      <div className="relative mt-auto flex flex-col items-start gap-2 pt-2 sm:flex-row sm:items-center sm:gap-4"><span className="whitespace-nowrap text-[15px] font-semibold text-accent sm:order-2 sm:text-base">{line}</span><span className="whitespace-nowrap text-sm font-semibold transition-transform group-hover:translate-x-1 sm:order-1">{x.open} <span className="sm:hidden">↑</span><span className="hidden sm:inline">→</span></span></div>
    </a>
  );
  return (
    <div>
      <p className="max-w-2xl text-lg leading-relaxed text-muted">{x.lead}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Reveal className="h-full"><Big href={`mailto:${CONTACT.email}`} onClick={onMailClick(CONTACT.email)} icon={<MailI />} title={x.mail} desc={x.mailD} line={CONTACT.email} /></Reveal>
        <Reveal className="h-full" delay={.05}><Big href={CONTACT.telegram} ext icon={<TgI />} title={x.tg} desc={x.tgD} line="@SmartBrainPlus" /></Reveal>
      </div>

      <h2 className="mt-14 font-display text-2xl font-extrabold">{x.helpT}</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {x.help.map(([t, d, I], i) => (
          <Reveal key={t} delay={i * .04} className="h-full"><div className="card flex h-full gap-4 p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/12 text-accent"><I /></span>
            <div><h3 className="font-display font-bold">{t}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{d}</p></div>
          </div></Reveal>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="card p-6">
          <h3 className="font-display text-lg font-bold">{x.tipsT}</h3>
          <ol className="mt-4 space-y-3">{x.tips.map((tip, i) => <li key={tip} className="flex items-start gap-3 text-sm text-muted"><span className="mt-px grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent to-accent2 text-xs font-bold text-accent-fg">{i + 1}</span><span className="leading-relaxed">{tip}</span></li>)}</ol>
        </div>
        <div className="card flex flex-col justify-between gap-4 p-6">
          <div><h3 className="font-display text-lg font-bold">{x.faq1}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{x.faq2}</p></div>
          <Link to="/faq" className="btn btn-ghost w-fit">{x.faqBtn} →</Link>
        </div>
      </div>

      <AskForm />
    </div>
  );
}
