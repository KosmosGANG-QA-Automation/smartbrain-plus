import { useI18n } from '../lib/i18n.jsx';
import Faq from '../components/Faq.jsx';
import AskForm from '../components/AskForm.jsx';
import { CONTACT, SELLER } from '../data/site.js';

const filled = v => v && !String(v).startsWith('[');
const sellerLine = filled(SELLER.name) ? `Продавец: ${SELLER.name}${filled(SELLER.inn) ? ', ИНН ' + SELLER.inn : ''}, ${SELLER.status}.` : 'Продавец: «Smart Brain Plus».';
const Offer = () => (
  <div className="prose-legal">
    <h2>1. Общие положения</h2><p>Настоящая оферта определяет условия продажи электронных материалов (PDF) на сайте «Smart Brain Plus». {sellerLine} Контакты: {CONTACT.email}.</p>
    <h2>2. Предмет</h2><p>Продавец передаёт Покупателю доступ к электронным материалам в формате PDF, выбранным в каталоге. Материалы предоставляются для личного обучения.</p>
    <h2>3. Оплата и цены</h2><p>Цены указаны в рублях РФ. Оплата производится через сервис ЮKassa (СБП, банковские карты и другие способы). После оплаты формируется чек в соответствии с законодательством о налоге на профессиональный доход.</p>
    <h2>4. Передача материалов</h2><ul><li>Ссылки на скачивание становятся доступны сразу после подтверждения оплаты и направляются на email Покупателя.</li><li>Каждая ссылка одноразовая и деактивируется после успешного скачивания. Если загрузка прервалась, ссылка остаётся активной.</li><li>Покупатель обязан сохранить полученные файлы.</li></ul>
    <h2>5. Возврат</h2><p>В связи с цифровым характером товара, переданного в полном объёме сразу после оплаты, возврат возможен только если файл не удалось получить по вине Продавца. Для обращения напишите на {CONTACT.email}.</p>
    <h2>6. Использование материалов</h2><p>Запрещено перепродавать и публично распространять полученные материалы.</p>
    <h2>7. Прочее</h2><p>Оплата заказа означает полное принятие условий настоящей оферты.</p>
  </div>
);
const Privacy = () => (
  <div className="prose-legal">
    <h2>1. Какие данные мы собираем</h2><p>Email покупателя, состав заказа и технические данные, необходимые для работы сайта. При входе через Google — адрес email и имя из вашего профиля Google.</p>
    <h2>2. Цели обработки</h2><ul><li>оформление заказа и выдача файлов;</li><li>отправка писем по заказу и промокодов;</li><li>формирование чеков и учёт платежей.</li></ul>
    <h2>3. Платежи</h2><p>Платёжные данные вводятся на стороне ЮKassa. Мы не получаем и не храним данные банковских карт.</p>
    <h2>4. Хранение и передача</h2><p>Данные не передаются третьим лицам, кроме платёжного сервиса и почтового провайдера в объёме, необходимом для исполнения заказа.</p>
    <h2>5. Права пользователя</h2><p>Вы можете запросить удаление или изменение данных, написав на {CONTACT.email}.{filled(SELLER.name) && ` Оператор: ${SELLER.name}${filled(SELLER.inn) ? ", ИНН " + SELLER.inn : ""}.`}</p>
  </div>
);

export default function Info({ page }) {
  const { t } = useI18n();
  const title = { faq: t('faq.title'), contact: t('contact.title'), offer: t('f.offer'), privacy: t('f.privacy') }[page];
  return (
    <div className="container-x max-w-3xl py-12 sm:py-16">
      <h1 className="font-display text-3xl font-extrabold">{title}</h1>
      <div className="mt-8">
        {page === 'faq' && <><Faq /><AskForm /></>}
        {page === 'offer' && <Offer />}
        {page === 'privacy' && <Privacy />}
        {page === 'contact' && (<>
          <p className="mb-6 text-muted">{t('contact.sub')}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <a href={`mailto:${CONTACT.email}`} className="card p-5 transition-colors hover:border-accent"><div className="text-sm text-muted">{t('contact.mail')}</div><div className="mt-1 break-all font-display font-bold">{CONTACT.email}</div></a>
            <a href={CONTACT.telegram} target="_blank" rel="noreferrer" className="card p-5 transition-colors hover:border-accent"><div className="text-sm text-muted">{t('contact.tg')}</div><div className="mt-1 font-display font-bold">@SmartBrainPlus</div></a>
          </div></>)}
      </div>
    </div>
  );
}
