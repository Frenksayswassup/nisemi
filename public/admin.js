// Nisemi admin panel: destinations, attractions, events and offers, stored in data/nisemi.db.
(() => {
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => '&#' + m.charCodeAt(0) + ';');
const dm = (s) => (s ? s.split('-').reverse().join('.') : '');
const TIERS = ['Ekonomike', 'Mesatare', 'Komode'];
const CAT = { histori: 'Histori', muze: 'Muze dhe art', natyre: 'Natyrë dhe pamje', argetim: 'Argëtim', familje: 'Për familje', nate: 'Jetë nate', blerje: 'Pazar dhe blerje', ushqim: 'Ushqim', sport: 'Sport' };
const KIND = { koncert: 'Koncert', festival: 'Festival', teater: 'Teatër', sport: 'Sport', panair: 'Panair / treg', tjeter: 'Tjetër' };
const STATUS = { 'e re': 'E re', kontaktuar: 'Kontaktuar', konfirmuar: 'Konfirmuar', paguar: 'Paguar', anuluar: 'Anuluar' };
const when = (iso) => { const d = new Date(iso), p = (n) => String(n).padStart(2, '0'); return Number.isNaN(+d) ? '' : `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`; };
const MON = ['janar', 'shkurt', 'mars', 'prill', 'maj', 'qershor', 'korrik', 'gusht', 'shtator', 'tetor', 'nëntor', 'dhjetor'];

// Fields of each form: [name, label, type, hint]. The server checks every value again (db.js).
const FORMS = {
  bookings: [['status', 'Statusi', 'enum'], ['admin_note', 'Shënimi juaj (klienti nuk e sheh)', 'long', 'p.sh. hoteli i zgjedhur, çmimi i konfirmuar, pagesa e marrë']],
  packages: [
    ['city_id', 'Destinacioni', 'city'], ['tier', 'Paketa', 'tier'],
    ['hotel', 'Hoteli që zgjidhni', 'text', 'p.sh. Hotel Artemide 4*. Del te paketa në vend të vlerësimit'],
    ['hotel_note_sq', 'Për hotelin, në shqip', 'text', 'p.sh. me mëngjes, 5 min nga Termini'], ['hotel_note_en', 'Për hotelin, në anglisht', 'text'],
    ['tours', 'Turet që përfshini', 'list'],
    ['price_pp', 'Çmimi juaj për person (€)', 'num', 'Bosh = faqja tregon vlerësimin automatik. Me çmim, paketa tregon “Çmimi ynë”'],
    ['note_sq', 'Çfarë përfshihet, në shqip', 'long', 'p.sh. fluturimi, hoteli, transferta, guida'], ['note_en', 'Çfarë përfshihet, në anglisht', 'long'],
    ['active', 'Shfaqet në faqe', 'bool'],
  ],
  cities: [
    ['name_sq', 'Emri në shqip', 'text'], ['name_en', 'Emri në anglisht', 'text', 'Përdoret edhe për kërkimin e hoteleve dhe tureve'],
    ['airport', 'Aeroporti (3 shkronja)', 'text', 'p.sh. FCO'], ['code', 'Kodi i qytetit (3 shkronja)', 'text', 'Për fluturimet, p.sh. ROM. Shpesh i njëjtë me aeroportin'],
    ['lat', 'Gjerësia gjeografike', 'num', 'p.sh. 41.9'], ['lng', 'Gjatësia gjeografike', 'num', 'p.sh. 12.5'],
    ['flight', 'Fluturimi vajtje-ardhje, për person (€)', 'prices'], ['hotel', 'Hoteli, për dhomë dyshe në natë (€)', 'prices'],
    ['food', 'Ushqimi, për person në ditë (€)', 'prices'], ['guide', 'Guida (€)', 'prices', 'Dy të parat për person; e treta për guidë private deri 15 veta'],
    ['landmark_sq', 'Simboli i qytetit në shqip', 'text'], ['landmark_en', 'Simboli i qytetit në anglisht', 'text'],
    ['dishes', 'Pjata për të provuar', 'list'], ['areas', 'Lagjet ku hahet mirë', 'list'],
    ['souvenirs', 'Suvenire për familjen', 'list'], ['shops', 'Ku blihen më lirë', 'list'],
    ['sort', 'Renditja', 'int', 'Numri më i vogël del i pari'], ['active', 'Shfaqet në faqe', 'bool'],
  ],
  attractions: [
    ['city_id', 'Destinacioni', 'city'], ['category', 'Kategoria', 'enum'],
    ['name_sq', 'Emri në shqip', 'text'], ['name_en', 'Emri në anglisht', 'text'],
    ['todo_sq', 'Çfarë të bësh, në shqip', 'long'], ['todo_en', 'Çfarë të bësh, në anglisht', 'long'],
    ['wiki', 'Titulli në Wikipedia (anglisht)', 'text', 'Merr foton dhe linkun nga en.wikipedia.org, p.sh. Colosseum'],
    ['commons_file', 'Skedari në Wikimedia Commons', 'text', 'Vetëm nëse foto e Wikipedias nuk të pëlqen'],
    ['image_url', 'Foto jote (link https://)', 'url', 'Ka përparësi ndaj Wikipedias'],
    ['video_url', 'Video (link YouTube ose skedar .mp4 / .webm)', 'url', 'Luhet pa zë kur klienti kalon miun mbi kartë. YouTube: vetëm video që lejojnë embed. Shto &t=30 për ta nisur nga sekonda 30'],
    ['video_credit', 'Autori dhe licenca e videos', 'text', 'Del mbi video, p.sh. Video: Emri, CC BY-SA 4.0 / Wikimedia Commons. E detyrueshme për videot CC BY'],
    ['video_page', 'Faqja e videos (link https://)', 'url', 'Ku klienti mund të shohë burimin dhe licencën'],
    ['sort', 'Renditja', 'int'], ['active', 'Shfaqet në faqe', 'bool'],
  ],
  events: [
    ['city_id', 'Destinacioni', 'city'], ['kind', 'Lloji', 'enum'], ['title', 'Titulli', 'text'], ['venue', 'Vendi', 'text'],
    ['start_date', 'Data e fillimit', 'date', 'Për event me datë të saktë'], ['end_date', 'Data e mbarimit', 'date'],
    ['month_from', 'Çdo vit, nga muaji', 'month', 'Për festivale që përsëriten pa datë të saktë'], ['month_to', 'deri në muajin', 'month'],
    ['price_from', 'Çmimi nga (€)', 'num'], ['url', 'Linku i biletave (https://)', 'url'], ['image_url', 'Foto (link https://)', 'url'],
    ['desc_sq', 'Përshkrimi në shqip', 'long'], ['desc_en', 'Përshkrimi në anglisht', 'long'], ['active', 'Shfaqet në faqe', 'bool'],
  ],
  offers: [
    ['city_id', 'Destinacioni', 'city'], ['price_pp', 'Çmimi për person (€)', 'num'],
    ['title_sq', 'Titulli në shqip', 'text'], ['title_en', 'Titulli në anglisht', 'text'],
    ['nights', 'Netë', 'int'], ['date_from', 'Nga data', 'date'], ['date_to', 'Deri më', 'date', 'Pas kësaj date oferta fshihet vetë'],
    ['desc_sq', 'Përshkrimi në shqip', 'long'], ['desc_en', 'Përshkrimi në anglisht', 'long'],
    ['includes_sq', 'Çfarë përfshihet, në shqip', 'long', 'p.sh. fluturimi, hoteli 3 yje me mëngjes, transferta'], ['includes_en', 'Çfarë përfshihet, në anglisht', 'long'],
    ['image_url', 'Foto (link https://)', 'url'], ['url', 'Linku për detaje (https://)', 'url'],
    ['featured', 'E rekomanduar (del e para)', 'bool'], ['active', 'Shfaqet në faqe', 'bool'],
  ],
};
const TABS = {
  bookings: { name: 'Kërkesat', one: 'kërkesë', hint: 'Kërkesat për rezervim nga klientët. Kontaktojini, konfirmoni hotelin, turet dhe çmimin, merrni pagesën dhe ndryshoni statusin.' },
  packages: { name: 'Paketat', one: 'paketë', hint: 'Hoteli, turet dhe çmimi që zgjidhni ju për çdo destinacion dhe nivel. Ku nuk keni plotësuar, faqja tregon vlerësimin automatik.' },
  offers: { name: 'Oferta', one: 'ofertë', hint: 'Paketat tuaja dalin në krye të faqes së destinacionit, me totalin për grupin.' },
  events: { name: 'Evente', one: 'event', hint: 'Koncerte, festivale dhe ndeshje. Eventet me datë fshihen vetë pasi kalojnë; ato vjetore mbeten.' },
  attractions: { name: 'Atraksione', one: 'atraksion', hint: 'Vendet për të parë. Klienti i filtron sipas kategorisë.' },
  cities: { name: 'Destinacione', one: 'destinacion', hint: 'Çmimet këtu janë vlerësimet kur nuk ka çmime reale. Fshirja e një destinacioni fshin edhe atraksionet, eventet dhe ofertat e tij.' },
};

let D = null, tab = 'bookings', editing = null;
const cityName = (id) => D.cities.find((c) => c.id === id)?.name_sq || '?';
const toast = (msg) => { const t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('show'), 2200); };

async function api(method, url, body) {
  if (method === 'POST' && !body) body = {};
  const res = await fetch(url, { method, headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
  const json = await res.json().catch(() => ({}));
  if (res.status === 401 && !url.endsWith('/login')) { showLogin('Seanca mbaroi. Hyr përsëri.'); throw new Error('Hyr përsëri'); }
  if (!res.ok) throw new Error(json.error || `Gabim ${res.status}`);
  return json;
}

/* ---------- Login ---------- */
function showLogin(msg) { $('app').hidden = true; $('login').hidden = false; if (msg) $('lmsg').textContent = msg; $('pw').focus(); }
$('lf').addEventListener('submit', async (e) => {
  e.preventDefault();
  try { await api('POST', '/api/admin/login', { password: $('pw').value }); $('pw').value = ''; await start(); }
  catch (err) { $('lmsg').textContent = err.message; }
});
$('out').addEventListener('click', async () => { await api('POST', '/api/admin/logout').catch(() => {}); showLogin('Dole nga paneli.'); });

/* ---------- List ---------- */
const COLS = {
  bookings: [['Kur', (r) => esc(when(r.created_at))], ['Klienti', (r) => `<b>${esc(r.name)}</b><br><a href="tel:${esc(r.phone.replace(/[^+\d]/g, ''))}">${esc(r.phone)}</a>${r.email ? `<br><a href="mailto:${esc(r.email)}">${esc(r.email)}</a>` : ''}`],
    ['Udhëtimi', (r) => `${esc(r.city)}, ${TIERS[r.tier] || ''}<br>${r.people} persona, ${r.nights} netë, nga ${dm(r.date)}`],
    ['Çmimi', (r) => (r.price_pp ? `€${r.price_pp}/person${r.own_price ? '' : ' <small>(vlerësim)</small>'}` : '')],
    ['Shënim', (r) => esc(r.message || '')], ['Statusi', (r) => `<span class="pill st-${esc(r.status.replace(' ', '-'))}">${esc(STATUS[r.status] || r.status)}</span>`]],
  packages: [['Destinacioni', (r) => esc(cityName(r.city_id))], ['Paketa', (r) => TIERS[r.tier] || ''], ['Hoteli', (r) => esc(r.hotel || '')],
    ['Ture', (r) => JSON.parse(r.tours || '[]').length], ['Çmimi', (r) => (r.price_pp ? '€' + r.price_pp : '<small>vlerësim</small>')]],
  offers: [['', (r) => (r.image_url ? `<img src="${esc(r.image_url)}" alt="">` : '')], ['Titulli', (r) => esc(r.title_sq) + (r.featured ? ' <span class="pill">E rekomanduar</span>' : '')],
    ['Destinacioni', (r) => esc(cityName(r.city_id))], ['Çmimi', (r) => '€' + r.price_pp], ['Datat', (r) => [dm(r.date_from), dm(r.date_to)].filter(Boolean).join(' – ')]],
  events: [['Titulli', (r) => esc(r.title)], ['Destinacioni', (r) => esc(cityName(r.city_id))], ['Lloji', (r) => esc(KIND[r.kind] || r.kind)],
    ['Kur', (r) => (r.start_date ? dm(r.start_date) + (r.end_date && r.end_date !== r.start_date ? ' – ' + dm(r.end_date) : '') : r.month_from ? 'Çdo vit, ' + MON[r.month_from - 1] + (r.month_to !== r.month_from ? ' – ' + MON[r.month_to - 1] : '') : '')]],
  attractions: [['', (r) => (r.image_url ? `<img src="${esc(r.image_url)}" alt="">` : '')], ['Emri', (r) => esc(r.name_sq)], ['Destinacioni', (r) => esc(cityName(r.city_id))], ['Kategoria', (r) => esc(CAT[r.category] || r.category)]],
  cities: [['Emri', (r) => esc(r.name_sq)], ['Aeroporti', (r) => esc(r.airport)], ['Fluturimi nga', (r) => '€' + JSON.parse(r.flight)[0]],
    ['Atraksione', (r) => D.attractions.filter((a) => a.city_id === r.id).length]],
};

function render() {
  const T = TABS[tab];
  const fresh = D.bookings.filter((b) => b.status === 'e re').length;
  $('tabs').innerHTML = Object.entries(TABS).map(([k, v]) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${k === tab}">${v.name}${k === 'bookings' && fresh ? ` <span class="pill">${fresh}</span>` : ''}</button>`).join('');
  $('add').hidden = tab === 'bookings';
  $('title').textContent = T.name; $('hint').textContent = T.hint; $('add').textContent = '+ Shto ' + T.one;
  const f = $('cityFilter'), keep = f.value;
  f.innerHTML = '<option value="">Të gjitha</option>' + D.cities.map((c) => `<option value="${c.id}">${esc(c.name_sq)}</option>`).join('');
  f.value = D.cities.some((c) => String(c.id) === keep) ? keep : '';
  f.parentElement.hidden = tab === 'cities';
  const rows = D[tab].filter((r) => tab === 'cities' || !f.value || r.city_id === Number(f.value));
  $('th').innerHTML = '<tr>' + COLS[tab].map(([h]) => `<th>${h}</th>`).join('') + '<th></th></tr>';
  const shown = (r) => tab === 'bookings' || r.active;
  $('rows').innerHTML = rows.map((r) => `<tr class="${shown(r) ? '' : 'off'}">${COLS[tab].map(([, fn]) => `<td>${fn(r)}</td>`).join('')}<td class="acts">${shown(r) ? '' : '<span class="pill">Fshehur</span>'}<button type="button" data-edit="${r.id}">Ndrysho</button><button type="button" class="danger" data-del="${r.id}">Fshi</button></td></tr>`).join('')
    || `<tr><td colspan="${COLS[tab].length + 1}">Ende asgjë këtu. Shtyp “+ Shto ${T.one}”.</td></tr>`;
}

/* ---------- Form ---------- */
const id = (name) => 'x_' + name;
function field([name, label, type, hint], v) {
  const lab = (inner, cls = '') => `<label class="${cls}">${esc(label)}${hint ? ` <small>${esc(hint)}</small>` : ''}${inner}</label>`;
  const val = esc(v ?? '');
  switch (type) {
    case 'bool': return `<label class="check"><input type="checkbox" id="${id(name)}" ${v ? 'checked' : ''}>${esc(label)}</label>`;
    case 'long': return lab(`<textarea id="${id(name)}" maxlength="1000">${val}</textarea>`, 'wide');
    case 'num': return lab(`<input id="${id(name)}" type="number" step="any" value="${val}">`);
    case 'int': return lab(`<input id="${id(name)}" type="number" step="1" value="${val}">`);
    case 'date': return lab(`<input id="${id(name)}" type="date" value="${val}">`);
    case 'url': return lab(`<input id="${id(name)}" type="url" placeholder="https://" value="${val}">`);
    case 'month': return lab(`<select id="${id(name)}"><option value="">-</option>${MON.map((m, i) => `<option value="${i + 1}" ${v === i + 1 ? 'selected' : ''}>${m}</option>`).join('')}</select>`);
    case 'city': return lab(`<select id="${id(name)}">${D.cities.map((c) => `<option value="${c.id}" ${v === c.id ? 'selected' : ''}>${esc(c.name_sq)}</option>`).join('')}</select>`);
    case 'tier': return lab(`<select id="${id(name)}">${TIERS.map((t, i) => `<option value="${i}" ${v === i ? 'selected' : ''}>${t}</option>`).join('')}</select>`);
    case 'enum': {
      const names = tab === 'events' ? KIND : tab === 'bookings' ? STATUS : CAT, list = tab === 'events' ? D.kinds : tab === 'bookings' ? D.statuses : D.categories;
      return lab(`<select id="${id(name)}">${list.map((k) => `<option value="${k}" ${v === k ? 'selected' : ''}>${esc(names[k] || k)}</option>`).join('')}</select>`);
    }
    case 'prices': {
      const p = v ? JSON.parse(v) : ['', '', ''];
      return `<fieldset class="wide" style="border:0;padding:0;margin:0"><legend style="font-weight:500;font-size:14px">${esc(label)}${hint ? ` <small>${esc(hint)}</small>` : ''}</legend><div class="grid">${TIERS.map((t, i) => `<label>${t}<input id="${id(name)}_${i}" type="number" min="0" step="any" value="${esc(p[i])}"></label>`).join('')}</div></fieldset>`;
    }
    case 'list': {
      const lines = (v ? JSON.parse(v) : []).map((x) => [x.n, x.sq, x.en].join(' | ')).join('\n');
      return lab(`<textarea id="${id(name)}" rows="5" placeholder="Emri | përshkrimi në shqip | përshkrimi në anglisht">${esc(lines)}</textarea><small>Një për rresht: Emri | shqip | anglisht</small>`, 'wide');
    }
    default: return lab(`<input id="${id(name)}" value="${val}">`);
  }
}

function openForm(row) {
  editing = row ? row.id : null;
  const fc = Number($('cityFilter').value);
  const blank = { active: 1, city_id: fc || D.cities[0]?.id, sort: 0, tier: 0 };
  if (tab !== 'cities' && !D.cities.length) return toast('Shto fillimisht një destinacion');
  const r = row || blank;
  $('ft').textContent = (row ? 'Ndrysho ' : 'Shto ') + TABS[tab].one;
  // A request is shown as sent; only its status and your note can be changed
  const info = tab === 'bookings' && row ? `<div class="wide booking"><b>${esc(row.name)}</b> · <a href="tel:${esc(row.phone.replace(/[^+\d]/g, ''))}">${esc(row.phone)}</a>${row.email ? ` · <a href="mailto:${esc(row.email)}">${esc(row.email)}</a>` : ''}<br>${esc(row.city)}, ${TIERS[row.tier] || ''}: ${row.people} persona, ${row.nights} netë, nga ${dm(row.date)}${row.price_pp ? ` · €${row.price_pp}/person${row.own_price ? '' : ' (vlerësim)'}, gjithsej €${row.total}` : ''}<br>Dërguar: ${esc(when(row.created_at))} · Gjuha: ${row.lang === 'en' ? 'anglisht' : 'shqip'}${row.message ? `<br>Shënimi i klientit: ${esc(row.message)}` : ''}</div>` : '';
  $('fields').innerHTML = info + FORMS[tab].map((f) => field(f, r[f[0]])).join('');
  $('err').textContent = '';
  $('ef').hidden = false;
  $('ef').scrollIntoView({ behavior: 'smooth', block: 'start' });
  $('fields').querySelector('input,select,textarea')?.focus({ preventScroll: true });
}
const closeForm = () => { $('ef').hidden = true; editing = null; };

function readForm() {
  const out = {};
  for (const [name, , type] of FORMS[tab]) {
    const el = $(id(name));
    if (type === 'bool') out[name] = el.checked ? 1 : 0;
    else if (type === 'prices') out[name] = [0, 1, 2].map((i) => { const x = $(`${id(name)}_${i}`).value; return x === '' ? NaN : Number(x); });
    else if (type === 'list') out[name] = el.value.split('\n').map((l) => l.split('|').map((s) => s.trim())).filter((p) => p[0]).map(([n, sq = '', en = '']) => ({ n, sq, en }));
    else out[name] = el.value;
  }
  for (const [name, , type] of FORMS[tab]) if (type === 'prices' && out[name].some((x) => !Number.isFinite(x))) throw new Error('Plotëso të tria çmimet');
  return out;
}

$('ef').addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = e.submitter; btn.disabled = true;
  try {
    const body = readForm();
    if (editing) await api('PUT', `/api/admin/${tab}/${editing}`, body);
    else await api('POST', `/api/admin/${tab}`, body);
    closeForm(); await reload(); toast('U ruajt');
  } catch (err) { $('err').textContent = err.message; }
  finally { btn.disabled = false; }
});
$('cancel').addEventListener('click', closeForm);
$('add').addEventListener('click', () => openForm(null));
$('cityFilter').addEventListener('change', render);

document.addEventListener('click', async (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.tab) { tab = b.dataset.tab; closeForm(); render(); }
  else if (b.dataset.edit) openForm(D[tab].find((r) => r.id === Number(b.dataset.edit)));
  else if (b.dataset.del) {
    const r = D[tab].find((x) => x.id === Number(b.dataset.del));
    const name = r.name_sq || r.title_sq || r.title || (tab === 'bookings' ? `kërkesën e ${r.name}` : tab === 'packages' ? `${cityName(r.city_id)}, ${TIERS[r.tier]}` : '');
    const extra = tab === 'cities' ? '\nDo të fshihen edhe atraksionet, eventet, ofertat dhe paketat e tij.' : '';
    if (!confirm(`Ta fshij “${name}”?${extra}\nKjo nuk kthehet mbrapsht. Për ta fshehur vetëm, hiq “Shfaqet në faqe”.`)) return;
    try { await api('DELETE', `/api/admin/${tab}/${r.id}`); if (editing === r.id) closeForm(); await reload(); toast('U fshi'); }
    catch (err) { toast(err.message); }
  }
});

async function reload() { D = await api('GET', '/api/admin/data'); render(); }
async function start() { $('login').hidden = true; $('app').hidden = false; await reload(); }

(async () => {
  const s = await api('GET', '/api/admin/session').catch(() => ({}));
  if (!s.configured) { showLogin('Paneli është i mbyllur. Shto ADMIN_PASSWORD=... te skedari .env dhe ruaje.'); return; }
  if (s.loggedIn) start(); else showLogin();
})();
})();
