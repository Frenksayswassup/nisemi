// Travelpayouts / Aviasales Data API: recently found prices, not live fares.
const { getJson, cached } = require('./http');
const HOUR = 3600000;
const DAY = 86400000;

const nightsOf = (t) => Math.round((Date.parse(t.return_at.slice(0, 10)) - Date.parse(t.departure_at.slice(0, 10))) / DAY);

async function query(dest, departure, back) {
  const params = new URLSearchParams({
    origin: 'TIA', destination: dest, departure_at: departure, return_at: back,
    one_way: 'false', currency: 'eur', sorting: 'price', limit: '100',
  });
  const json = await getJson(`https://api.travelpayouts.com/aviasales/v3/prices_for_dates?${params}`, {
    headers: { 'X-Access-Token': process.env.TRAVELPAYOUTS_TOKEN },
  });
  return (json.data || []).filter((t) => t.price > 0 && t.departure_at && t.return_at).sort((a, b) => a.price - b.price);
}

// exact: cheapest for the chosen dates. month: cheapest similar trip that month.
function flightsTo(dest, date, back, nights) {
  if (!process.env.TRAVELPAYOUTS_TOKEN) return null;
  return cached(`Travelpayouts|${dest}|${date}|${back}`, 3 * HOUR, async () => {
    const pick = (t) => t && {
      price: t.price, stops: t.transfers || 0, airline: t.airline || '',
      date: t.departure_at.slice(0, 10), nights: nightsOf(t),
    };
    const exact = await query(dest, date, back);
    const today = new Date().toISOString().slice(0, 10);
    const month = (await query(dest, date.slice(0, 7), back.slice(0, 7)))
      .filter((t) => t.departure_at.slice(0, 10) > today && nightsOf(t) >= 1 && Math.abs(nightsOf(t) - nights) <= 2);
    return { exact: pick(exact[0]) || null, month: pick(month[0]) || null };
  });
}

// Search page on Aviasales with your marker, so bookings are credited to you.
function searchLink(dest, date, back) {
  const marker = process.env.TRAVELPAYOUTS_MARKER;
  if (!marker) return null;
  const dm = (d) => d.slice(8, 10) + d.slice(5, 7);
  return { base: `https://www.aviasales.com/search/TIA${dm(date)}${dest}${dm(back)}`, query: `?marker=${encodeURIComponent(marker)}` };
}

module.exports = { flightsTo, searchLink };
