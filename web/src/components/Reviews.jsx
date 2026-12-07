import reviews from '../data/reviews.json';
import { useI18n } from '../lib/i18n.jsx';
import Reveal from './Reveal.jsx';
// Показывает только реальные отзывы из src/data/reviews.json: [{ "name": "...", "text": "...", "course": "..." }]
export default function Reviews() {
  const { t } = useI18n();
  if (!reviews.length) return null;
  return (
    <section className="container-x mt-24">
      <h2 className="mb-8 text-center font-display text-3xl font-extrabold">{t('reviews.title')}</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {reviews.map((r, i) => (
          <Reveal key={i} delay={i % 3 * .05} className="card p-5">
            <p className="leading-relaxed">«{r.text}»</p>
            <p className="mt-4 text-sm font-semibold">{r.name}{r.course && <span className="font-normal text-muted"> · {r.course}</span>}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
