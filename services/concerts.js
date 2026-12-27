// Ticketmaster Discovery API: real concerts and events near a city for the trip dates.
// Optional: works only when TICKETMASTER_API_KEY is set in .env.
const { getJson, cached } = require('./http');
const HOUR = 3600000;

function concertsIn(city, from, to) {
  const key = process.env.TICKETMASTER_API_KEY;
  if (!key) return null;
  return cached(`Ticketmaster|${city.airport}|${from}|${to}`, 6 * HOUR, async () => {
    const params = new URLSearchParams({
      apikey: key, latlong: `${city.lat},${city.lng}`, radius: '30', unit: 'km', locale: '*',
      startDateTime: `${from}T00:00:00Z`, endDateTime: `${to}T23:59:59Z`, sort: 'date,asc', size: '40',
    });
    const json = await getJson(`https://app.ticketmaster.com/discovery/v2/events.json?${params}`);
    const seen = new Set();
    return (json._embedded?.events || [])
      .map((e) => ({
        title: e.name,
        date: e.dates?.start?.localDate || null,
        time: (e.dates?.start?.localTime || '').slice(0, 5),
        venue: e._embedded?.venues?.[0]?.name || '',
        kind: e.classifications?.[0]?.segment?.name || '',
        price: e.priceRanges?.[0]?.min || null,
        url: e.url,
        img: (e.images || []).filter((i) => i.ratio === '16_9').sort((a, b) => a.width - b.width).find((i) => i.width >= 500)?.url || null,
      }))
      .filter((e) => /^https:\/\//.test(e.url || '') && !seen.has(e.title + e.date) && seen.add(e.title + e.date))
      .slice(0, 12);
  });
}

module.exports = { concertsIn };
