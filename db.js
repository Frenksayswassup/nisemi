// SQLite database (built into Node, no package needed): data/nisemi.db
// Destinations, attractions, events and offers. Edited from the admin panel at /admin.
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const db = new DatabaseSync(process.env.DB_FILE || path.join(__dirname, 'data', 'nisemi.db'));
db.exec('PRAGMA foreign_keys = ON; PRAGMA journal_mode = WAL;');
db.exec(`
CREATE TABLE IF NOT EXISTS cities (
  id INTEGER PRIMARY KEY, name_sq TEXT NOT NULL, name_en TEXT NOT NULL,
  airport TEXT NOT NULL, code TEXT NOT NULL, lat REAL NOT NULL, lng REAL NOT NULL,
  flight TEXT NOT NULL, hotel TEXT NOT NULL, food TEXT NOT NULL, guide TEXT NOT NULL,
  landmark_sq TEXT, landmark_en TEXT, dishes TEXT NOT NULL DEFAULT '[]', areas TEXT NOT NULL DEFAULT '[]',
  sort INTEGER NOT NULL DEFAULT 0, active INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS attractions (
  id INTEGER PRIMARY KEY, city_id INTEGER NOT NULL REFERENCES cities(id) ON DELETE CASCADE,
  name_sq TEXT NOT NULL, name_en TEXT NOT NULL, todo_sq TEXT, todo_en TEXT,
  category TEXT NOT NULL DEFAULT 'histori', wiki TEXT, commons_file TEXT, image_url TEXT,
  sort INTEGER NOT NULL DEFAULT 0, active INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY, city_id INTEGER NOT NULL REFERENCES cities(id) ON DELETE CASCADE,
  title TEXT NOT NULL, kind TEXT NOT NULL DEFAULT 'koncert',
  start_date TEXT, end_date TEXT, month_from INTEGER, month_to INTEGER,
  venue TEXT, desc_sq TEXT, desc_en TEXT, price_from REAL, url TEXT, image_url TEXT,
  active INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS offers (
  id INTEGER PRIMARY KEY, city_id INTEGER NOT NULL REFERENCES cities(id) ON DELETE CASCADE,
  title_sq TEXT NOT NULL, title_en TEXT, desc_sq TEXT, desc_en TEXT,
  includes_sq TEXT, includes_en TEXT, price_pp REAL NOT NULL, nights INTEGER,
  date_from TEXT, date_to TEXT, image_url TEXT, url TEXT,
  featured INTEGER NOT NULL DEFAULT 0, active INTEGER NOT NULL DEFAULT 1);
-- The agency's own choice for each city and tier (0 Ekonomike, 1 Mesatare, 2 Komode): hotel, tours, price per person
CREATE TABLE IF NOT EXISTS packages (
  id INTEGER PRIMARY KEY, city_id INTEGER NOT NULL REFERENCES cities(id) ON DELETE CASCADE, tier INTEGER NOT NULL,
  hotel TEXT, hotel_note_sq TEXT, hotel_note_en TEXT, tours TEXT NOT NULL DEFAULT '[]', price_pp REAL,
  note_sq TEXT, note_en TEXT, active INTEGER NOT NULL DEFAULT 1);
-- Booking requests sent from the public page. The client pays the agency directly after it confirms.
CREATE TABLE IF NOT EXISTS bookings (
  id INTEGER PRIMARY KEY, created_at TEXT NOT NULL, city_id INTEGER, city TEXT NOT NULL, tier INTEGER NOT NULL,
  people INTEGER NOT NULL, nights INTEGER NOT NULL, date TEXT NOT NULL, price_pp REAL, total REAL, own_price INTEGER NOT NULL DEFAULT 0,
  name TEXT NOT NULL, phone TEXT NOT NULL, email TEXT, message TEXT, lang TEXT, status TEXT NOT NULL DEFAULT 'e re', admin_note TEXT);
`);

// Columns added after the first version. Older databases get them here.
for (const col of ['video_url', 'video_credit', 'video_page']) {
  if (!db.prepare("SELECT 1 FROM pragma_table_info('attractions') WHERE name = ?").get(col)) db.exec(`ALTER TABLE attractions ADD COLUMN ${col} TEXT`);
}
// Souvenirs to buy and where they are cheaper, per city: lists of { n, sq, en }
for (const col of ['souvenirs', 'shops']) {
  if (!db.prepare("SELECT 1 FROM pragma_table_info('cities') WHERE name = ?").get(col)) db.exec(`ALTER TABLE cities ADD COLUMN ${col} TEXT NOT NULL DEFAULT '[]'`);
}

const CATEGORIES = ['histori', 'muze', 'natyre', 'argetim', 'familje', 'nate', 'blerje', 'ushqim', 'sport'];
const KINDS = ['koncert', 'festival', 'teater', 'sport', 'panair', 'tjeter'];
const STATUSES = ['e re', 'kontaktuar', 'konfirmuar', 'paguar', 'anuluar'];

// Fills an empty database from data/cities.js and data/seed.js.
function seed() {
  if (db.prepare('SELECT COUNT(*) n FROM cities').get().n) return;
  const cities = require('./data/cities');
  const { categoryOf, moreAttractions, events } = require('./data/seed');
  const addCity = db.prepare(`INSERT INTO cities (name_sq,name_en,airport,code,lat,lng,flight,hotel,food,guide,landmark_sq,landmark_en,dishes,areas,sort)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`);
  const addAtt = db.prepare(`INSERT INTO attractions (city_id,name_sq,name_en,todo_sq,todo_en,category,wiki,commons_file,sort) VALUES (?,?,?,?,?,?,?,?,?)`);
  const addEv = db.prepare(`INSERT INTO events (city_id,title,kind,month_from,month_to,desc_sq,desc_en) VALUES (?,?,?,?,?,?,?)`);
  const J = JSON.stringify;
  db.exec('BEGIN');
  try {
    cities.forEach((c, i) => {
      const id = addCity.run(c.n[0], c.n[1], c.a, c.code, c.at[0], c.at[1], J(c.f), J(c.h), J(c.e), J(c.g), c.lm[0], c.lm[1],
        J(c.d.map(([n, [sq, en]]) => ({ n, sq, en }))), J(c.r.map(([n, [sq, en]]) => ({ n, sq, en }))), i).lastInsertRowid;
      const atts = [...c.att.map(([w, nm, td, file]) => [w, categoryOf[w] || 'histori', nm, td, file]),
        ...(moreAttractions[c.a] || []).map(([w, cat, nm, td]) => [w, cat, nm, td, null])];
      atts.forEach(([w, cat, nm, td, file], k) => addAtt.run(id, nm[0], nm[1], td[0], td[1], cat, w, file || null, k));
      for (const [t, kind, a, b, sq, en] of events[c.a] || []) addEv.run(id, t, kind, a, b, sq, en);
    });
    db.exec('COMMIT');
    console.log(`Database created with ${cities.length} destinations.`);
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}
seed();

// Souvenir tips from data/souvenirs.js, only for cities that have none yet (never overwrites admin edits).
{
  const tips = require('./data/souvenirs');
  const L = (rows) => JSON.stringify(rows.map(([n, sq, en]) => ({ n, sq, en })));
  const put = db.prepare("UPDATE cities SET souvenirs = ?, shops = ? WHERE airport = ? AND souvenirs = '[]' AND shops = '[]'");
  for (const [airport, t] of Object.entries(tips)) put.run(L(t.buy), L(t.where), airport);
}

// What the admin panel may write, and how each field is checked.
const text = (max) => ({ type: 'text', max });
const price3 = { type: 'prices' };
const TABLES = {
  cities: {
    name_sq: { ...text(60), required: true }, name_en: { ...text(60), required: true },
    airport: { type: 'iata', required: true }, code: { type: 'iata', required: true },
    lat: { type: 'num', min: -90, max: 90, required: true }, lng: { type: 'num', min: -180, max: 180, required: true },
    flight: { ...price3, required: true }, hotel: { ...price3, required: true }, food: { ...price3, required: true }, guide: { ...price3, required: true },
    landmark_sq: text(80), landmark_en: text(80), dishes: { type: 'list' }, areas: { type: 'list' }, souvenirs: { type: 'list' }, shops: { type: 'list' },
    sort: { type: 'int', min: 0, max: 9999 }, active: { type: 'bool' },
  },
  attractions: {
    city_id: { type: 'city', required: true }, name_sq: { ...text(100), required: true }, name_en: { ...text(100), required: true },
    todo_sq: text(500), todo_en: text(500), category: { type: 'enum', values: CATEGORIES, required: true },
    wiki: text(200), commons_file: text(200), image_url: { type: 'url' }, video_url: { type: 'url' }, video_credit: text(200), video_page: { type: 'url' },
    sort: { type: 'int', min: 0, max: 9999 }, active: { type: 'bool' },
  },
  events: {
    city_id: { type: 'city', required: true }, title: { ...text(150), required: true }, kind: { type: 'enum', values: KINDS, required: true },
    start_date: { type: 'date' }, end_date: { type: 'date' }, month_from: { type: 'int', min: 1, max: 12 }, month_to: { type: 'int', min: 1, max: 12 },
    venue: text(150), desc_sq: text(500), desc_en: text(500), price_from: { type: 'num', min: 0, max: 99999 },
    url: { type: 'url' }, image_url: { type: 'url' }, active: { type: 'bool' },
  },
  offers: {
    city_id: { type: 'city', required: true }, title_sq: { ...text(150), required: true }, title_en: text(150),
    desc_sq: text(1000), desc_en: text(1000), includes_sq: text(500), includes_en: text(500),
    price_pp: { type: 'num', min: 0, max: 99999, required: true }, nights: { type: 'int', min: 1, max: 60 },
    date_from: { type: 'date' }, date_to: { type: 'date' }, image_url: { type: 'url' }, url: { type: 'url' },
    featured: { type: 'bool' }, active: { type: 'bool' },
  },
  packages: {
    city_id: { type: 'city', required: true }, tier: { type: 'int', min: 0, max: 2, required: true },
    hotel: text(150), hotel_note_sq: text(300), hotel_note_en: text(300), tours: { type: 'list' },
    price_pp: { type: 'num', min: 1, max: 99999 }, note_sq: text(600), note_en: text(600), active: { type: 'bool' },
  },
  // Only the status and the agency's own note can be changed from the admin panel; the request itself stays as sent.
  bookings: { status: { type: 'enum', values: STATUSES, required: true }, admin_note: text(1000) },
};

// Returns [clean row, null] or [null, error message].
function clean(table, body) {
  const spec = TABLES[table], out = {};
  for (const [key, f] of Object.entries(spec)) {
    let v = body[key];
    if (typeof v === 'string') v = v.trim();
    if (v === undefined || v === null || v === '') {
      if (f.required) return [null, `${key} mungon`];
      out[key] = f.type === 'bool' ? 0 : f.type === 'list' ? '[]' : null;
      continue;
    }
    switch (f.type) {
      case 'text': v = String(v); if (v.length > f.max) return [null, `${key} është shumë i gjatë`]; break;
      case 'iata': v = String(v).toUpperCase(); if (!/^[A-Z]{3}$/.test(v)) return [null, `${key} duhet të ketë 3 shkronja`]; break;
      case 'num': case 'int':
        v = Number(v);
        if (!Number.isFinite(v) || (f.type === 'int' && !Number.isInteger(v)) || v < f.min || v > f.max) return [null, `${key} nuk është i saktë`];
        break;
      case 'bool': v = v === true || v === 1 || v === '1' || v === 'on' ? 1 : 0; break;
      case 'enum': if (!f.values.includes(v)) return [null, `${key} nuk është i saktë`]; break;
      case 'date': if (!/^\d{4}-\d\d-\d\d$/.test(v) || Number.isNaN(Date.parse(v))) return [null, `${key} duhet të jetë datë`]; break;
      case 'url': v = String(v); if (!/^https:\/\/[^\s"'<>]+$/.test(v) || v.length > 500) return [null, `${key} duhet të fillojë me https://`]; break;
      case 'city': v = Number(v); if (!db.prepare('SELECT 1 FROM cities WHERE id = ?').get(v)) return [null, 'destinacioni nuk ekziston']; break;
      case 'prices':
        if (!Array.isArray(v) || v.length !== 3 || !v.every((x) => Number.isFinite(x) && x >= 0 && x < 100000)) return [null, `${key}: duhen 3 çmime`];
        v = JSON.stringify(v.map(Number)); break;
      case 'list':
        if (!Array.isArray(v) || v.length > 20) return [null, `${key} nuk është listë`];
        v = JSON.stringify(v.map((x) => ({ n: String(x.n || '').slice(0, 80), sq: String(x.sq || '').slice(0, 200), en: String(x.en || '').slice(0, 200) })).filter((x) => x.n));
        break;
    }
    out[key] = v;
  }
  if (table === 'events') {
    if (!out.start_date && !(out.month_from && out.month_to)) return [null, 'Vendos datën ose muajt kur ndodh çdo vit'];
    if (out.start_date && out.end_date && out.end_date < out.start_date) return [null, 'Data e mbarimit është para fillimit'];
  }
  if (table === 'offers' && out.date_from && out.date_to && out.date_to < out.date_from) return [null, 'Data e mbarimit është para fillimit'];
  return [out, null];
}

const ORDER = { cities: 'sort, id', bookings: 'id DESC', packages: 'city_id, tier, id' };
const all = (table) => db.prepare(`SELECT * FROM ${table} ORDER BY ${ORDER[table] || 'city_id, id'}`).all();
function create(table, row) {
  const keys = Object.keys(row);
  return db.prepare(`INSERT INTO ${table} (${keys.join(',')}) VALUES (${keys.map(() => '?').join(',')})`).run(...Object.values(row)).lastInsertRowid;
}
function update(table, id, row) {
  const keys = Object.keys(row);
  return db.prepare(`UPDATE ${table} SET ${keys.map((k) => k + ' = ?').join(',')} WHERE id = ?`).run(...Object.values(row), id).changes;
}
const remove = (table, id) => db.prepare(`DELETE FROM ${table} WHERE id = ?`).run(id).changes;

// Everything the public page needs, in the shape public/app.js uses.
function publicCities() {
  const today = new Date().toISOString().slice(0, 10);
  const atts = db.prepare('SELECT * FROM attractions WHERE active = 1 ORDER BY sort, id').all();
  const evs = db.prepare('SELECT * FROM events WHERE active = 1 AND (start_date IS NULL OR COALESCE(end_date, start_date) >= ?) ORDER BY start_date, month_from').all(today);
  const offs = db.prepare('SELECT * FROM offers WHERE active = 1 AND (date_to IS NULL OR date_to >= ?) ORDER BY featured DESC, price_pp').all(today);
  const pkgs = db.prepare('SELECT * FROM packages WHERE active = 1 ORDER BY id').all();
  const P = JSON.parse;
  // One package per tier: the first active one the agency entered, or null (the page then shows its estimate)
  const pkOf = (cityId) => [0, 1, 2].map((t) => {
    const k = pkgs.find((x) => x.city_id === cityId && x.tier === t);
    return k ? {
      hotel: k.hotel || '', hn: [k.hotel_note_sq || '', k.hotel_note_en || k.hotel_note_sq || ''],
      tours: P(k.tours || '[]').map((x) => [x.n, [x.sq || '', x.en || x.sq || '']]), price: k.price_pp,
      note: [k.note_sq || '', k.note_en || k.note_sq || ''],
    } : null;
  });
  return db.prepare('SELECT * FROM cities WHERE active = 1 ORDER BY sort, id').all().map((c) => ({
    id: c.id, n: [c.name_sq, c.name_en], a: c.airport, pk: pkOf(c.id), code: c.code, at: [c.lat, c.lng],
    f: P(c.flight), h: P(c.hotel), e: P(c.food), g: P(c.guide), lm: [c.landmark_sq || c.name_sq, c.landmark_en || c.name_en],
    d: P(c.dishes).map((x) => [x.n, [x.sq, x.en]]), r: P(c.areas).map((x) => [x.n, [x.sq, x.en]]),
    sv: P(c.souvenirs || '[]').map((x) => [x.n, [x.sq, x.en]]), sh: P(c.shops || '[]').map((x) => [x.n, [x.sq, x.en]]),
    att: atts.filter((a) => a.city_id === c.id).map((a) => ({ id: a.id, n: [a.name_sq, a.name_en], todo: [a.todo_sq || '', a.todo_en || a.todo_sq || ''], cat: a.category, img: a.image_url, vid: a.video_url, vc: a.video_credit, vp: a.video_page })),
    ev: evs.filter((e) => e.city_id === c.id).map((e) => ({ id: e.id, title: e.title, kind: e.kind, start: e.start_date, end: e.end_date, mf: e.month_from, mt: e.month_to, venue: e.venue, desc: [e.desc_sq || '', e.desc_en || e.desc_sq || ''], price: e.price_from, url: e.url, img: e.image_url })),
    of: offs.filter((o) => o.city_id === c.id).map((o) => ({ id: o.id, title: [o.title_sq, o.title_en || o.title_sq], desc: [o.desc_sq || '', o.desc_en || o.desc_sq || ''], inc: [o.includes_sq || '', o.includes_en || o.includes_sq || ''], price: o.price_pp, nights: o.nights, from: o.date_from, to: o.date_to, img: o.image_url, url: o.url, featured: !!o.featured })),
  }));
}

const attractionsOf = (cityId) => db.prepare('SELECT id, name_en, wiki, commons_file, image_url, video_url, video_credit, video_page FROM attractions WHERE city_id = ? AND active = 1').all(cityId);
const city = (id) => db.prepare('SELECT * FROM cities WHERE id = ? AND active = 1').get(id);
const addBooking = (b) => create('bookings', { created_at: new Date().toISOString(), status: 'e re', ...b });
const newBookings = () => db.prepare("SELECT COUNT(*) n FROM bookings WHERE status = 'e re'").get().n;

module.exports = { db, TABLES, CATEGORIES, KINDS, STATUSES, addBooking, newBookings, clean, all, create, update, remove, publicCities, attractionsOf, city };
