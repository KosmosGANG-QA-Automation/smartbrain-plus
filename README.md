# Smart Brain Plus — магазин электронных курсов

## Запуск
```
npm install
npm run dev        # сайт: http://localhost:5173  ·  API: http://localhost:3001
```
Оплата по умолчанию в **тестовом режиме** (`server/.env`: `PAYMENT_MODE=mock`) — кнопка «Имитировать успешную оплату».
Письма (ссылки, промокод) в тестовом режиме печатаются в консоль сервера.

## Структура
- `web/` — React + Vite + Tailwind + Framer Motion. Каталог: `web/src/data/catalog.json`, реквизиты: `web/src/data/site.js`, отзывы: `web/src/data/reviews.json`.
- `server/` — Node.js (Express, SQLite). PDF лежат в `server/storage/` (вне публичной папки), выдаются по одноразовым токенам.
- `tools/build-storage.mjs` — собирает `server/storage` из `_extracted/` и обновляет манифесты.

## Подключение ЮKassa
В `server/.env`: `PAYMENT_MODE=live`, `YOOKASSA_SHOP_ID`, `YOOKASSA_SECRET_KEY`.
В личном кабинете ЮKassa → HTTP-уведомления: `https://ВАШ-ДОМЕН/api/yookassa/webhook`, событие `payment.succeeded`.
