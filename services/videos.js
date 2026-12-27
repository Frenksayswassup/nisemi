// Short attraction videos from Pexels (free API key: https://www.pexels.com/api/). Optional: PEXELS_API_KEY in .env.
// A video link set in the admin panel always wins. Pexels asks for a credit to the videographer and to Pexels.
const { getJson, cached } = require('./http');
const DAY = 86400000;

// The MP4 closest to 960px wide: sharp enough for a card, light enough to start on hover.
function bestFile(v) {
  const files = (v.video_files || []).filter((f) => f.file_type === 'video/mp4' && f.width && /^https:\/\//.test(f.link || ''));
  return files.sort((a, b) => Math.abs(a.width - 960) - Math.abs(b.width - 960))[0] || null;
}

function search(query) {
  const key = process.env.PEXELS_API_KEY;
  if (!key) return null;
  return cached(`Pexels|${query}`, 7 * DAY, async () => {
    const q = new URLSearchParams({ query, per_page: '8', orientation: 'landscape', size: 'medium' });
    const json = await getJson(`https://api.pexels.com/videos/search?${q}`, { headers: { Authorization: key } });
    // Short clips loop well on a card; long ones are usually vlogs or drone tours.
    const v = (json.videos || []).filter((x) => x.duration >= 4 && x.duration <= 40 && bestFile(x))[0];
    if (!v) return null;
    return { src: bestFile(v).link, poster: v.image || null, page: v.url || null, by: v.user?.name || '', byUrl: v.user?.url || null, from: 'Pexels' };
  });
}

// { attraction id: { src, poster, page, by, byUrl, from } or null }
async function videosFor(rows, cityName) {
  const found = await Promise.all(rows.map((a) => (a.video_url
    ? { src: a.video_url, poster: null, page: a.video_page || null, by: a.video_credit || '', byUrl: null, from: null }
    : search(`${a.name_en} ${cityName}`))));
  return Object.fromEntries(rows.map((a, i) => [a.id, found[i] || null]));
}

module.exports = { videosFor };
