// Fetch with a timeout, plus a small in-memory cache shared by the services.
async function getJson(url, options = {}) {
  const res = await fetch(url, { ...options, signal: AbortSignal.timeout(12000) });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(`HTTP ${res.status} ${String(body.message || body.error || '').slice(0, 120)}`.trim());
  }
  return res.json();
}

const store = new Map();
const errors = {}; // last problem per service, shown at /api/status
// Failures are remembered for 2 minutes so a broken key does not flood the API.
function cached(key, ms, load) {
  const hit = store.get(key);
  if (hit && hit.until > Date.now()) return hit.value;
  if (store.size > 500) store.delete(store.keys().next().value);
  const entry = { until: Date.now() + ms };
  entry.value = load().then((value) => {
    delete errors[key.split('|')[0]];
    return value;
  }).catch((err) => {
    entry.until = Date.now() + 120000;
    errors[key.split('|')[0]] = err.message;
    console.warn(`${key.split('|')[0]}: ${err.message}`);
    return null;
  });
  store.set(key, entry);
  return entry.value;
}

module.exports = { getJson, cached, errors, clearCache: () => {
  store.clear();
  for (const name of Object.keys(errors)) delete errors[name];
} };
