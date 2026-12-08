import { useI18n } from '../lib/i18n.jsx';
import { FAQ } from '../data/site.js';
export default function Faq({ limit }) {
  const { lang } = useI18n();
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {(limit ? FAQ[lang].slice(0, limit) : FAQ[lang]).map(([q, a]) => (
        <details key={q} className="card group px-5 py-4 open:border-accent/50">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">{q}<span className="text-accent transition-transform group-open:rotate-45 text-xl leading-none">+</span></summary>
          <p className="mt-3 text-muted leading-relaxed">{a}</p>
        </details>
      ))}
    </div>
  );
}
