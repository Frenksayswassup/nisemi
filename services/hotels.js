// Booking.com search pages, turned into partner links through Travelpayouts.
// Needs TRAVELPAYOUTS_TOKEN, _MARKER and _TRS (the Project ID). Without them the link still works, but earns nothing.
const { getJson, cached } = require('./http');

// tier 0: cheapest first. tier 1: 3 stars. tier 2: 4 stars.
function searchUrl(city, { date, back, people, rooms, tier }) {
  const q = new URLSearchParams({
    ss: `${city.n[1]}`, checkin: date, checkout: back,
    group_adults: people, no_rooms: rooms, group_children: 0, order: 'price',
  });
  if (tier) q.set('nflt', `class=${tier + 2}`);
  return `https://www.booking.com/searchresults.html?${q}`;
}

async function hotelLink(city, trip) {
  const url = searchUrl(city, trip);
  const { TRAVELPAYOUTS_TOKEN: token, TRAVELPAYOUTS_MARKER: marker, TRAVELPAYOUTS_TRS: trs } = process.env;
  if (!token || !marker || !trs) return url;
  const partner = await cached(`Booking link|${url}`, 86400000, async () => {
    const json = await getJson('https://api.travelpayouts.com/links/v1/create', {
      method: 'POST',
      headers: { 'X-Access-Token': token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ trs: Number(trs), marker: Number(marker), shorten: false, links: [{ url, sub_id: 'hotels' }] }),
    });
    const link = json.result?.links?.[0];
    if (!/^https:\/\//.test(link?.partner_url || '')) throw new Error(link?.message || 'no partner link returned');
    return link.partner_url;
  });
  return partner || url;
}

module.exports = { hotelLink };
