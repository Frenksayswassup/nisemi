// Photos of attractions from Wikipedia (images from Wikimedia Commons). No key needed.
const { getJson, cached } = require('./http');
const DAY = 86400000;
const UA = { 'User-Agent': 'Nisemi/0.1 (travel planner prototype)', Accept: 'application/json' };
const wiki = (title) => `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`;

// A chosen file on Commons, for pages whose main image is a logo or a map.
async function commons(file) {
  const j = await getJson(`https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url&iiurlwidth=960&titles=${encodeURIComponent('File:' + file)}`, { headers: UA });
  const info = Object.values(j.query?.pages || {})[0]?.imageinfo?.[0];
  return info ? info.thumburl || info.url : null;
}

// The page's main image. Wikimedia only serves some thumbnail widths; 960 is one of them.
async function lead(title) {
  const j = await getJson(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`, { headers: UA });
  const o = j.originalimage, th = j.thumbnail;
  if (!o || /\.svg\b|logo/i.test(o.source)) return null; // logos and maps
  return o.width > 960 && th && /\/thumb\//.test(th.source) ? th.source.replace(/\/\d+px-/, '/960px-') : o.source;
}

const photo = (title, file) => cached(`Wikipedia|${title}|${file || ''}`, 7 * DAY, async () => {
  const img = file ? await commons(file) : await lead(title);
  return img ? { img, page: file && title === file ? null : wiki(title) } : null;
});

// Photos for attraction rows from the database: { id: { img, page } }. A photo set in the admin panel wins.
async function photosFor(rows) {
  const found = await Promise.all(rows.map((a) => (a.image_url ? { img: a.image_url, page: a.wiki ? wiki(a.wiki) : null }
    : a.wiki || a.commons_file ? photo(a.wiki || a.commons_file, a.commons_file) : null)));
  return Object.fromEntries(rows.map((a, i) => [a.id, found[i]]));
}

module.exports = { photosFor };
