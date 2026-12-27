// Viator Partner API v2, basic affiliate access.
const { getJson, cached } = require('./http');
const HOUR = 3600000;
const API = 'https://api.viator.com/partner';

const headers = () => ({
  'exp-api-key': process.env.VIATOR_API_KEY,
  Accept: 'application/json;version=2.0',
  'Accept-Language': 'en-US',
  'Content-Type': 'application/json',
});

const destinations = () => cached('Viator destinations', 7 * 24 * HOUR, async () =>
  (await getJson(`${API}/destinations`, { headers: headers() })).destinations || []);

// Several places share a name (Paris, Texas), so take the one nearest our city.
async function destinationId(city) {
  const all = (await destinations()) || [];
  const far = (d) => (d.center ? Math.hypot(d.center.latitude - city.at[0], d.center.longitude - city.at[1]) : 999);
  const best = all.filter((d) => d.name === city.n[1]).sort((a, b) => far(a) - far(b))[0];
  if (!best || far(best) > 2) throw new Error(`destination not found: ${city.n[1]}`);
  return best.destinationId;
}

function toursIn(city) {
  if (!process.env.VIATOR_API_KEY) return null;
  return cached(`Viator|${city.a}`, 12 * HOUR, async () => {
    const id = await destinationId(city);
    const json = await getJson(`${API}/products/search`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify({
        filtering: { destination: String(id) },
        sorting: { sort: 'DEFAULT' },
        pagination: { start: 1, count: 50 },
        currency: 'EUR',
      }),
    });
    // Cheapest of the well-rated guided tours, not simply the cheapest product.
    return (json.products || [])
      .map((p) => ({
        title: p.title,
        price: p.pricing?.summary?.fromPrice,
        rating: p.reviews?.combinedAverageRating || 0,
        reviews: p.reviews?.totalReviews || 0,
        private: (p.flags || []).includes('PRIVATE_TOUR'),
        url: p.productUrl,
      }))
      .filter((t) => t.price > 0 && t.rating >= 4 && t.reviews >= 10 && /tour|guide|walk/i.test(t.title)
        && !/audio|self-guided/i.test(t.title) && /^https:\/\//.test(t.url || ''))
      .sort((a, b) => a.price - b.price)
      .slice(0, 6);
  });
}

module.exports = { toursIn };
