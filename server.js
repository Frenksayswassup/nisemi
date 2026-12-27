const crypto = require('crypto');
const express = require('express');
const fs = require('fs');
const path = require('path');
const { parseEnv } = require('util');
const { clearCache, errors } = require('./services/http');

// Reads .env at startup and again whenever it is saved.
const ENV_FILE = path.join(__dirname, '.env');
const KEYS = ['TRAVELPAYOUTS_TOKEN', 'TRAVELPAYOUTS_MARKER', 'TRAVELPAYOUTS_TRS', 'VIATOR_API_KEY', 'TICKETMASTER_API_KEY', 'PEXELS_API_KEY', 'ADMIN_PASSWORD'];
function loadEnv() {
  let found;
  try {
    found = parseEnv(fs.readFileSync(ENV_FILE, 'utf8').replace(/^\uFEFF/, ''));
  } catch (err) {
    console.warn('.env was not loaded:', err.message);
  }
  // A key removed from .env stops working at once. Without a .env, keys set by the host stay.
  if (found) for (const key of KEYS) if (found[key]?.trim()) process.env[key] = found[key].trim(); else delete process.env[key];
  clearCache();
}
const keyStatus = () => Object.fromEntries(KEYS.map((key) => [key, Boolean(process.env[key])]));
const showKeys = () => console.log('Keys:', KEYS.filter((k) => k !== 'ADMIN_PASSWORD').map((k) => `${k} ${process.env[k] ? 'yes' : 'NO'}`).join(', '));
loadEnv();
fs.watchFile(ENV_FILE, { interval: 1000 }, () => { loadEnv(); showKeys(); });

const store = require('./db');
const { flightsTo, searchLink } = require('./services/flights');
const { toursIn } = require('./services/tours');
const { hotelLink } = require('./services/hotels');
const { photosFor } = require('./services/photos');
const { videosFor } = require('./services/videos');
const { concertsIn } = require('./services/concerts');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
// MapLibre GL JS for the window-seat view, served from the installed package (no CDN needed)
app.use('/vendor/maplibre-gl', express.static(path.join(__dirname, 'node_modules', 'maplibre-gl', 'dist'), { maxAge: '7d' }));

app.get('/', (req, res) => res.render('index'));
app.get('/api/cities', (req, res) => res.json(store.publicCities()));

// Photos of a city's attractions by attraction id. null means no photo.
app.get('/api/photos/:id', async (req, res) => {
  const city = /^\d+$/.test(req.params.id) && store.city(Number(req.params.id));
  if (!city) return res.sendStatus(404);
  res.json(await photosFor(store.attractionsOf(city.id)));
});

// Short videos of a city's attractions by attraction id. null means no video (the card zooms its photo instead).
app.get('/api/videos/:id', async (req, res) => {
  const city = /^\d+$/.test(req.params.id) && store.city(Number(req.params.id));
  if (!city) return res.sendStatus(404);
  res.json(await videosFor(store.attractionsOf(city.id), city.name_en));
});

// Real concerts and events from Ticketmaster for the trip dates. null means no key or no answer.
app.get('/api/concerts/:id', async (req, res) => {
  const city = /^\d+$/.test(req.params.id) && store.city(Number(req.params.id));
  const date = String(req.query.date || ''), nights = Number(req.query.nights);
  if (!city || !/^\d{4}-\d\d-\d\d$/.test(date) || Number.isNaN(Date.parse(date)) || !Number.isInteger(nights) || nights < 1 || nights > 21) return res.sendStatus(400);
  const back = new Date(Date.parse(date) + nights * 86400000).toISOString().slice(0, 10);
  res.json(await concertsIn(city, date, back));
});

// Which keys are loaded (true or false only). Not available in production.
app.get('/api/status', (req, res) => {
  if (process.env.NODE_ENV === 'production') return res.sendStatus(404);
  res.json({ ...keyStatus(), errors });
});

// Sends the visitor to Booking.com with the trip filled in, through the partner link when it is set up.
app.get('/go/hotel', async (req, res) => {
  const city = store.publicCities().find((c) => c.a === req.query.city);
  const date = String(req.query.date || '');
  const [nights, people, tier] = ['nights', 'people', 'tier'].map((k) => Number(req.query[k]));
  const whole = (n, min, max) => Number.isInteger(n) && n >= min && n <= max;
  if (!city || !/^\d{4}-\d\d-\d\d$/.test(date) || Number.isNaN(Date.parse(date))
    || !whole(nights, 1, 21) || !whole(people, 1, 50) || !whole(tier, 0, 2)) return res.sendStatus(400);
  const back = new Date(Date.parse(date) + nights * 86400000).toISOString().slice(0, 10);
  // Booking.com searches take up to 30 adults.
  const adults = Math.min(people, 30);
  res.set('Cache-Control', 'no-store');
  res.redirect(await hotelLink(city, { date, back, people: adults, rooms: Math.ceil(adults / 2), tier }));
});

// Real flights and tours for every city. null means: use the estimate.
app.get('/api/live', async (req, res) => {
  const date = String(req.query.date || '');
  const nights = Number(req.query.nights);
  const start = /^\d{4}-\d\d-\d\d$/.test(date) ? Date.parse(date) : NaN;
  if (Number.isNaN(start) || start < Date.now() - 2 * 86400000 || start > Date.now() + 400 * 86400000
    || !Number.isInteger(nights) || nights < 1 || nights > 21) {
    return res.status(400).json({ error: 'date or nights is not valid' });
  }
  const back = new Date(start + nights * 86400000).toISOString().slice(0, 10);
  const rows = await Promise.all(store.publicCities().map(async (c) => {
    const [flights, tours] = await Promise.all([flightsTo(c.code, date, back, nights), toursIn(c)]);
    return [c.a, { flights, tours, search: searchLink(c.code, date, back) }];
  }));
  res.json(Object.fromEntries(rows));
});

/* ---------- Booking requests ---------- */
// The client sends a request for a package; the agency confirms hotel, tours and price and takes the payment itself.
const bookTries = new Map();
app.post('/api/book', express.json({ limit: '10kb' }), (req, res) => {
  if (!req.is('application/json')) return res.status(415).json({ error: 'Duhet JSON' });
  const ip = req.ip, now = Date.now(), t = bookTries.get(ip) || { n: 0, until: now + 3600000 };
  if (t.until < now) { t.n = 0; t.until = now + 3600000; }
  if (t.n >= 6) return res.status(429).json({ error: 'Too many requests. Please call or write to us.' });
  const b = req.body || {};
  // Hidden field that people never fill in: an automatic form filler does. Answer as if it worked.
  if (b.website) return res.json({ ok: true });
  const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
  const int = (v, min, max) => (Number.isInteger(v) && v >= min && v <= max ? v : null);
  const num = (v) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 && v < 10000000 ? Math.round(v * 100) / 100 : null);
  const c = store.city(Number(b.city_id));
  const row = {
    city_id: c ? c.id : null, city: c ? c.name_sq : '', tier: int(b.tier, 0, 2), people: int(b.people, 1, 50), nights: int(b.nights, 1, 21),
    date: /^\d{4}-\d\d-\d\d$/.test(b.date || '') ? b.date : null, price_pp: num(b.price_pp), total: num(b.total), own_price: b.own_price ? 1 : 0,
    name: str(b.name, 80), phone: str(b.phone, 30), email: str(b.email, 120), message: str(b.message, 1000), lang: b.lang === 'en' ? 'en' : 'sq',
  };
  const en = row.lang === 'en';
  if (!c || row.tier === null || !row.people || !row.nights || !row.date) return res.status(400).json({ error: en ? 'The trip details are not valid. Reload the page and try again.' : 'Detajet e udhëtimit nuk janë të sakta. Rifresko faqen dhe provo përsëri.' });
  if (row.name.length < 2) return res.status(400).json({ error: en ? 'Please write your name.' : 'Shkruani emrin.' });
  if (!/^[+\d][\d\s()./-]{5,29}$/.test(row.phone)) return res.status(400).json({ error: en ? 'Please write a phone number we can call or message.' : 'Shkruani një numër telefoni ku mund t\'ju telefonojmë ose shkruajmë.' });
  if (row.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email)) return res.status(400).json({ error: en ? 'The email address is not valid.' : 'Adresa e email-it nuk është e saktë.' });
  t.n++; bookTries.set(ip, t);
  const id = Number(store.addBooking(row));
  console.log(`Kërkesë e re rezervimi #${id}: ${row.city}, ${row.people} persona, ${row.date} (shiko /admin)`);
  res.json({ ok: true, id });
});

/* ---------- Admin panel ---------- */
// Password from ADMIN_PASSWORD in .env. Sessions live in memory, so a restart logs everyone out.
const sessions = new Map();
const tries = new Map();
const SESSION_MS = 12 * 3600000;
const cookieOf = (req) => /(?:^|;\s*)nisemi_admin=([a-f0-9]{64})/.exec(req.headers.cookie || '')?.[1];
const isAdmin = (req) => {
  const token = cookieOf(req), until = token && sessions.get(token);
  if (!until || until < Date.now()) { if (token) sessions.delete(token); return false; }
  return true;
};
const sameSecret = (a, b) => crypto.timingSafeEqual(crypto.createHash('sha256').update(a).digest(), crypto.createHash('sha256').update(b).digest());
const setCookie = (res, token, maxAge) => res.setHeader('Set-Cookie',
  `nisemi_admin=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`);

app.get('/admin', (req, res) => {
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Cache-Control', 'no-store');
  res.sendFile(path.join(__dirname, 'views', 'admin.html'));
});

// Writes must be JSON: a form on another site cannot send that, and the cookie is SameSite=Strict.
app.use('/api/admin', express.json({ limit: '100kb' }), (req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  // DELETE needs no body: browsers will not send it from another site without asking the server first.
  if ((req.method === 'POST' || req.method === 'PUT') && !req.is('application/json')) return res.status(415).json({ error: 'Duhet JSON' });
  next();
});

app.get('/api/admin/session', (req, res) => res.json({ configured: Boolean(process.env.ADMIN_PASSWORD), loggedIn: isAdmin(req) }));

app.post('/api/admin/login', (req, res) => {
  if (!process.env.ADMIN_PASSWORD) return res.status(503).json({ error: 'Vendos ADMIN_PASSWORD te .env' });
  const ip = req.ip, t = tries.get(ip) || { n: 0, until: Date.now() + 900000 };
  if (t.until < Date.now()) { t.n = 0; t.until = Date.now() + 900000; }
  if (t.n >= 10) return res.status(429).json({ error: 'Shumë përpjekje. Provo pas 15 minutash.' });
  if (!sameSecret(String(req.body?.password || ''), process.env.ADMIN_PASSWORD)) {
    t.n++; tries.set(ip, t);
    return res.status(401).json({ error: 'Fjalëkalimi është gabim' });
  }
  tries.delete(ip);
  const token = crypto.randomBytes(32).toString('hex');
  sessions.set(token, Date.now() + SESSION_MS);
  setCookie(res, token, SESSION_MS / 1000);
  res.json({ ok: true });
});

app.post('/api/admin/logout', (req, res) => {
  sessions.delete(cookieOf(req));
  setCookie(res, '', 0);
  res.json({ ok: true });
});

app.use('/api/admin', (req, res, next) => (isAdmin(req) ? next() : res.status(401).json({ error: 'Hyr përsëri' })));

app.get('/api/admin/data', (req, res) => res.json({
  cities: store.all('cities'), attractions: store.all('attractions'), events: store.all('events'), offers: store.all('offers'),
  packages: store.all('packages'), bookings: store.all('bookings'),
  categories: store.CATEGORIES, kinds: store.KINDS, statuses: store.STATUSES,
}));

const tableOf = (req, res) => {
  if (!store.TABLES[req.params.table]) { res.sendStatus(404); return null; }
  return req.params.table;
};
app.post('/api/admin/:table', (req, res) => {
  const table = tableOf(req, res); if (!table) return;
  if (table === 'bookings') return res.status(405).json({ error: 'Kërkesat vijnë vetëm nga faqja' });
  const [row, error] = store.clean(table, req.body || {});
  if (error) return res.status(400).json({ error });
  res.json({ id: Number(store.create(table, row)) });
});
app.put('/api/admin/:table/:id', (req, res) => {
  const table = tableOf(req, res); if (!table) return;
  const [row, error] = store.clean(table, req.body || {});
  if (error) return res.status(400).json({ error });
  if (!store.update(table, Number(req.params.id), row)) return res.sendStatus(404);
  res.json({ ok: true });
});
app.delete('/api/admin/:table/:id', (req, res) => {
  const table = tableOf(req, res); if (!table) return;
  if (!store.remove(table, Number(req.params.id))) return res.sendStatus(404);
  res.json({ ok: true });
});

app.listen(PORT, () => {
  showKeys();
  console.log(`Nisemi: http://localhost:${PORT}`);
});
