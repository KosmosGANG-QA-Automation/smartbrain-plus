import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const __dir = import.meta.dirname;
const ROOT = path.resolve(__dir, '..');
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, '../web/src/data/catalog.json'), 'utf8'));
const filesIndex = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/files.json'), 'utf8'));
const PRODUCTS = new Map(catalog.products.map(p => [p.id, p]));

const env = process.env;
const PORT = Number(env.PORT || 3001);
const MODE = env.PAYMENT_MODE || 'mock';                 // mock | live
const PUBLIC_URL = (env.PUBLIC_URL || 'http://localhost:5173').replace(/\/$/, '');
const SECRET = env.SESSION_SECRET || 'dev-only-secret-change-me';
const PROMO_PERCENT = 15;
const YK = { shop: env.YOOKASSA_SHOP_ID, key: env.YOOKASSA_SECRET_KEY };
if (MODE === 'live' && (!YK.shop || !YK.key)) throw new Error('PAYMENT_MODE=live требует YOOKASSA_SHOP_ID и YOOKASSA_SECRET_KEY');

// ---------- БД ----------
fs.mkdirSync(path.join(ROOT, 'data'), { recursive: true });
const db = new DatabaseSync(path.join(ROOT, 'data/shop.db'));
db.exec(`
CREATE TABLE IF NOT EXISTS orders(
  id TEXT PRIMARY KEY, access_key TEXT NOT NULL, email TEXT NOT NULL, items TEXT NOT NULL,
  subtotal INTEGER NOT NULL, discount INTEGER NOT NULL, total INTEGER NOT NULL, promo TEXT,
  status TEXT NOT NULL DEFAULT 'pending', payment_id TEXT, created_at INTEGER NOT NULL, paid_at INTEGER);
CREATE TABLE IF NOT EXISTS downloads(
  token TEXT PRIMARY KEY, order_id TEXT NOT NULL, file_id TEXT NOT NULL,
  state TEXT NOT NULL DEFAULT 'idle', claimed_at INTEGER, used_at INTEGER);
CREATE TABLE IF NOT EXISTS promos(
  code TEXT PRIMARY KEY, email TEXT NOT NULL, percent INTEGER NOT NULL,
  expires_at INTEGER NOT NULL, used_order TEXT, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS outbox(id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT, subject TEXT, body TEXT, created_at INTEGER);
`);

const now = () => Date.now();
const rid = n => crypto.randomBytes(n).toString('hex');
const normEmail = e => String(e || '').trim().toLowerCase();
const validEmail = e => /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/.test(e) && e.length <= 254;
const sign = v => crypto.createHmac('sha256', SECRET).update(v).digest('base64url');
const sendMail = (email, subject, body) => {
  db.prepare('INSERT INTO outbox(email,subject,body,created_at) VALUES(?,?,?,?)').run(email, subject, body, now());
  console.log(`\n✉  [письмо → ${email}] ${subject}\n${body}\n`);          // TODO: SMTP (NovaHosting) на боевом сервере
};

// ---------- Расчёт заказа (цены только из каталога) ----------
function price(items, promoCode, email) {
  const ids = [...new Set(items)].filter(id => PRODUCTS.has(id));
  if (!ids.length) throw httpErr(400, 'Корзина пуста');
  const subtotal = ids.reduce((s, id) => s + PRODUCTS.get(id).priceRub, 0);
  let discount = 0, promo = null;
  if (promoCode) {
    const p = db.prepare('SELECT * FROM promos WHERE code=?').get(String(promoCode).trim().toUpperCase());
    if (!p) throw httpErr(400, 'Промокод не найден');
    if (p.used_order) throw httpErr(400, 'Промокод уже использован');
    if (p.expires_at < now()) throw httpErr(400, 'Срок действия промокода истёк');
    if (p.email !== email) throw httpErr(400, 'Промокод выдан на другой email');
    discount = Math.round(subtotal * p.percent / 100); promo = p;
  }
  return { ids, subtotal, discount, total: subtotal - discount, promo };
}
function httpErr(status, message) { const e = new Error(message); e.status = status; return e; }

// ---------- Оплата ----------
async function createPayment(order) {
  if (MODE === 'mock') return { id: 'mock_' + order.id, url: `${PUBLIC_URL}/mock-pay/${order.id}` };
  const res = await fetch('https://api.yookassa.ru/v3/payments', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Idempotence-Key': order.id,
      Authorization: 'Basic ' + Buffer.from(`${YK.shop}:${YK.key}`).toString('base64') },
    body: JSON.stringify({
      amount: { value: (order.total).toFixed(2), currency: 'RUB' },
      capture: true,
      confirmation: { type: 'redirect', return_url: `${PUBLIC_URL}/order/${order.id}?key=${order.access_key}` },
      description: `Заказ №${order.id.slice(0, 8)}`,
      metadata: { order_id: order.id }
      // способ оплаты не фиксируем: ЮKassa покажет СБП, SberPay, T-Pay, карты и др. по настройкам магазина
    })
  });
  const data = await res.json();
  if (!res.ok) { console.error('YooKassa error', data); throw httpErr(502, 'Платёжный сервис недоступен'); }
  return { id: data.id, url: data.confirmation.confirmation_url };
}
async function fetchPaymentStatus(paymentId) {      // источник истины — API, а не тело webhook
  const r = await fetch(`https://api.yookassa.ru/v3/payments/${encodeURIComponent(paymentId)}`, {
    headers: { Authorization: 'Basic ' + Buffer.from(`${YK.shop}:${YK.key}`).toString('base64') } });
  return r.ok ? r.json() : null;
}
function markPaid(orderId) {                        // идемпотентно
  const o = db.prepare('SELECT * FROM orders WHERE id=?').get(orderId);
  if (!o || o.status === 'paid') return o;
  db.prepare("UPDATE orders SET status='paid', paid_at=? WHERE id=? AND status!='paid'").run(now(), orderId);
  const ins = db.prepare('INSERT INTO downloads(token,order_id,file_id) VALUES(?,?,?)');
  for (const pid of JSON.parse(o.items)) for (const f of filesIndex[pid] || []) ins.run(rid(24), orderId, f.id);
  if (o.promo) db.prepare('UPDATE promos SET used_order=? WHERE code=?').run(orderId, o.promo);
  let promoMsg = '';
  const hasPack = JSON.parse(o.items).some(id => PRODUCTS.get(id)?.type === 'pack');
  if (hasPack) {
    const earlier = db.prepare("SELECT items FROM orders WHERE email=? AND status='paid' AND id!=?").all(o.email, orderId)
      .some(r => JSON.parse(r.items).some(id => PRODUCTS.get(id)?.type === 'pack'));
    if (!earlier) {
      const code = 'SMART-' + rid(3).toUpperCase();
      db.prepare('INSERT INTO promos(code,email,percent,expires_at,created_at) VALUES(?,?,?,?,?)')
        .run(code, o.email, PROMO_PERCENT, now() + 90 * 864e5, now());
      promoMsg = `\n\nВаш подарок: промокод ${code} на скидку ${PROMO_PERCENT}% на следующую покупку (действует 90 дней).`;
    }
  }
  sendMail(o.email, `Заказ №${o.id.slice(0, 8)} оплачен`,
    `Спасибо за покупку! Ссылки для скачивания: ${PUBLIC_URL}/order/${o.id}?key=${o.access_key}\nКаждая ссылка одноразовая.${promoMsg}`);
  return db.prepare('SELECT * FROM orders WHERE id=?').get(orderId);
}

// ---------- Приложение ----------
const app = express();
app.disable('x-powered-by');
const jsonSmall = express.json({ limit: '50kb' });
app.use((q, r, n) => (q.path === '/api/contact' ? n() : jsonSmall(q, r, n)));
app.use((req, res, next) => {
  res.set({ 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'same-origin' });
  if (env.CORS_ORIGIN) { res.set({ 'Access-Control-Allow-Origin': env.CORS_ORIGIN, 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Credentials': 'true' }); if (req.method === 'OPTIONS') return res.sendStatus(204); }
  next();
});
const hits = new Map();
const limit = (max, windowMs) => (req, res, next) => {
  const k = req.ip + req.path, t = now(); const a = (hits.get(k) || []).filter(x => t - x < windowMs);
  if (a.length >= max) return res.status(429).json({ error: 'Слишком много запросов, попробуйте позже' });
  a.push(t); hits.set(k, a); next();
};
const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

app.get('/api/config', (_q, res) => res.json({ mode: MODE, googleClientId: env.GOOGLE_CLIENT_ID || null, promoPercent: PROMO_PERCENT }));

// Вопрос из формы «Не нашли ответ?»: письмо владельцу, reply-to — почта посетителя
const ATTACH_OK = /.(png|jpe?g|webp|gif|pdf|txt|zip|docx?)$/i;
app.post('/api/contact', limit(5, 60_000), express.json({ limit: '14mb' }), (req, res) => {
  const name = String(req.body.name || '').trim().slice(0, 80), email = normEmail(req.body.email), message = String(req.body.message || '').trim().slice(0, 3000);
  if (!name || !validEmail(email) || message.length < 5) return res.status(400).json({ error: 'Проверьте имя, e-mail и текст вопроса' });
  const saved = [];
  for (const f of Array.isArray(req.body.files) ? req.body.files.slice(0, 3) : []) {
    const fname = path.basename(String(f.name || 'file')).replace(/[^w.-а-яА-ЯёЁ ]/g, '_').slice(0, 80); const buf = Buffer.from(String(f.data || ''), 'base64');
    if (!ATTACH_OK.test(fname) || !buf.length || buf.length > 3 * 1024 * 1024) return res.status(400).json({ error: 'Файл "' + fname + '" не подходит: допустимы изображения, PDF, txt, zip, doc до 3 МБ' });
    const dir = path.join(ROOT, 'data', 'uploads'); fs.mkdirSync(dir, { recursive: true }); const fp = path.join(dir, rid(4) + '-' + fname); fs.writeFileSync(fp, buf); saved.push(fp);
  }
  const tail = saved.length ? '\n\nВложения (' + saved.length + '):\n' + saved.join('\n') : '';
  sendMail(process.env.OWNER_EMAIL || 'smartbrainplus1@gmail.com', 'Вопрос с сайта от ' + name, 'От: ' + name + ' <' + email + '>\n(ответить на: ' + email + ')\n\n' + message + tail);
  res.json({ ok: true });
});

app.post('/api/promo/validate', limit(20, 60_000), (req, res) => {
  const email = normEmail(req.body.email); const p = price(req.body.items || [], req.body.code, email);
  res.json({ percent: p.promo.percent, discount: p.discount, total: p.total });
});

app.post('/api/checkout', limit(10, 60_000), wrap(async (req, res) => {
  const email = normEmail(req.body.email);
  if (!validEmail(email)) throw httpErr(400, 'Укажите корректный email');
  if (req.body.consent !== true) throw httpErr(400, 'Необходимо принять оферту и политику конфиденциальности');
  const p = price(req.body.items || [], req.body.promo, email);
  const order = { id: crypto.randomUUID(), access_key: rid(16), total: p.total };
  db.prepare('INSERT INTO orders(id,access_key,email,items,subtotal,discount,total,promo,created_at) VALUES(?,?,?,?,?,?,?,?,?)')
    .run(order.id, order.access_key, email, JSON.stringify(p.ids), p.subtotal, p.discount, p.total, p.promo?.code || null, now());
  const pay = await createPayment(order);
  db.prepare('UPDATE orders SET payment_id=? WHERE id=?').run(pay.id, order.id);
  res.json({ orderId: order.id, key: order.access_key, paymentUrl: pay.url });
}));

app.post('/api/yookassa/webhook', wrap(async (req, res) => {
  const payId = req.body?.object?.id;
  if (MODE === 'live' && payId && req.body.event === 'payment.succeeded') {
    const real = await fetchPaymentStatus(payId);
    const o = real && db.prepare('SELECT * FROM orders WHERE id=?').get(real.metadata?.order_id);
    if (o && real.status === 'succeeded' && real.paid && Number(real.amount.value) === o.total && real.amount.currency === 'RUB') markPaid(o.id);
  }
  res.sendStatus(200);
}));

if (MODE === 'mock') app.post('/api/mock/pay/:id', (req, res) => {          // имитация успешной оплаты (только для разработки)
  const o = db.prepare('SELECT * FROM orders WHERE id=?').get(req.params.id);
  if (!o) throw httpErr(404, 'Заказ не найден');
  markPaid(o.id); res.json({ ok: true, key: o.access_key });
});

function orderView(o) {
  const items = JSON.parse(o.items).map(id => PRODUCTS.get(id)).filter(Boolean);
  const view = { id: o.id, email: o.email, status: o.status, total: o.total, discount: o.discount, items: items.map(p => ({ id: p.id, title: p.title })) };
  if (o.status === 'paid') {
    view.files = db.prepare('SELECT * FROM downloads WHERE order_id=?').all(o.id).map(d => {
      const f = Object.values(filesIndex).flat().find(x => x.id === d.file_id);
      return { token: d.token, title: f?.title, size: f?.size, state: d.state === 'used' ? 'used' : 'ready' };
    });
    const bonus = db.prepare("SELECT code,percent,expires_at FROM promos WHERE email=? AND used_order IS NULL AND created_at>=? AND created_at<=?").get(o.email, o.paid_at - 5000, o.paid_at + 60_000);
    if (bonus) view.bonusPromo = bonus;
  }
  return view;
}
app.get('/api/orders/:id', wrap(async (req, res) => {
  let o = db.prepare('SELECT * FROM orders WHERE id=?').get(req.params.id);
  const keyOk = o && typeof req.query.key === 'string' && req.query.key.length === o.access_key.length &&
    crypto.timingSafeEqual(Buffer.from(req.query.key), Buffer.from(o.access_key));
  if (!keyOk) throw httpErr(404, 'Заказ не найден');
  if (o.status === 'pending' && MODE === 'live' && o.payment_id) {        // подстраховка, если webhook задержался
    const real = await fetchPaymentStatus(o.payment_id);
    if (real?.status === 'succeeded' && real.paid && Number(real.amount.value) === o.total) o = markPaid(o.id);
  }
  res.json(orderView(o));
}));

// Одноразовая выдача: прерванная загрузка не «сжигает» ссылку, успешная — гасит её
app.get('/download/:token', (req, res) => {
  const t = now();
  const claimed = db.prepare(`UPDATE downloads SET state='active', claimed_at=? WHERE token=? AND (state='idle' OR (state='active' AND claimed_at<?))`)
    .run(t, req.params.token, t - 15 * 60_000);
  if (!claimed.changes) return res.status(410).type('text').send('Ссылка недействительна или уже использована.');
  const d = db.prepare('SELECT * FROM downloads WHERE token=?').get(req.params.token);
  const f = Object.values(filesIndex).flat().find(x => x.id === d.file_id);
  const abs = f && path.join(ROOT, 'storage', f.file);
  if (!abs || !abs.startsWith(path.join(ROOT, 'storage')) || !fs.existsSync(abs)) return res.status(404).type('text').send('Файл не найден.');
  res.set({ 'Content-Type': 'application/pdf', 'Content-Length': f.size, 'Cache-Control': 'no-store',
    'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(f.downloadName)}` });
  res.on('finish', () => db.prepare("UPDATE downloads SET state='used', used_at=? WHERE token=?").run(now(), d.token));
  res.on('close', () => { if (!res.writableFinished) db.prepare("UPDATE downloads SET state='idle' WHERE token=? AND state='active'").run(d.token); });
  fs.createReadStream(abs).pipe(res);
});

// ---------- Вход через Google (по желанию) ----------
const cookie = (req, n) => (req.headers.cookie || '').split('; ').find(c => c.startsWith(n + '='))?.slice(n.length + 1);
const sessionEmail = req => { const v = cookie(req, 'sid'); if (!v) return null; const [b, s] = v.split('.'); return s === sign(b) ? Buffer.from(b, 'base64url').toString() : null; };
app.post('/api/auth/google', limit(20, 60_000), wrap(async (req, res) => {
  if (!env.GOOGLE_CLIENT_ID) throw httpErr(501, 'Вход через Google ещё не настроен');
  const r = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(String(req.body.credential || '')));
  const info = await r.json();
  if (!r.ok || info.aud !== env.GOOGLE_CLIENT_ID || info.email_verified !== 'true') throw httpErr(401, 'Не удалось войти через Google');
  const b = Buffer.from(normEmail(info.email)).toString('base64url');
  res.set('Set-Cookie', `sid=${b}.${sign(b)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000${PUBLIC_URL.startsWith('https') ? '; Secure' : ''}`);
  res.json({ email: normEmail(info.email), name: info.name });
}));
app.post('/api/auth/logout', (_q, res) => { res.set('Set-Cookie', 'sid=; Max-Age=0; Path=/'); res.json({ ok: true }); });
app.get('/api/me', (req, res) => res.json({ email: sessionEmail(req) }));
app.get('/api/my/orders', (req, res) => {
  const email = sessionEmail(req); if (!email) throw httpErr(401, 'Нужно войти');
  res.json(db.prepare("SELECT * FROM orders WHERE email=? AND status='paid' ORDER BY paid_at DESC").all(email).map(o => ({ ...orderView(o), key: o.access_key })));
});

// ---------- Продакшн: раздача собранного фронтенда ----------
const dist = path.join(ROOT, '../web/dist');
if (fs.existsSync(dist)) { app.use(express.static(dist)); app.get(/^\/(?!api|download).*/, (_q, res) => res.sendFile(path.join(dist, 'index.html'))); }

app.use((err, _req, res, _next) => {
  if (!err.status) console.error(err);
  res.status(err.status || 500).json({ error: err.status ? err.message : 'Внутренняя ошибка сервера' });
});
app.listen(PORT, () => console.log(`API: http://localhost:${PORT}  (оплата: ${MODE})`));
