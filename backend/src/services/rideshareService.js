import { db } from '../db/client.js';

function pseudoRandom(seed) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
  }
  return Math.abs(h % 10000) / 10000;
}

/**
 * Simulates Uber and Lyft estimates and persists comparison history.
 */
export function compareRides({ userId, origin, destination, passengers }) {
  const key = `${origin}:${destination}:${passengers}`;
  const baseDistance = 2 + pseudoRandom(`${key}:distance`) * 28;
  const trafficFactor = 0.8 + pseudoRandom(`${key}:traffic`) * 1.8;

  const uber = providerEstimate('Uber', baseDistance, trafficFactor, passengers, 1.1);
  const lyft = providerEstimate('Lyft', baseDistance, trafficFactor, passengers, 1.02);

  const results = [uber, lyft];

  db.prepare(
    'INSERT INTO ride_comparisons(user_id, origin, destination, requested_at, results_json) VALUES(?, ?, ?, ?, ?)'
  ).run(userId, origin, destination, new Date().toISOString(), JSON.stringify(results));

  return {
    origin,
    destination,
    passengers,
    comparedAt: new Date().toISOString(),
    results
  };
}

/**
 * Returns user's historical ride comparisons.
 */
export function getHistory(userId) {
  const rows = db
    .prepare(
      'SELECT id, origin, destination, requested_at, results_json FROM ride_comparisons WHERE user_id = ? ORDER BY requested_at DESC LIMIT 25'
    )
    .all(userId);

  return rows.map((row) => ({
    id: row.id,
    origin: row.origin,
    destination: row.destination,
    requestedAt: row.requested_at,
    results: JSON.parse(row.results_json)
  }));
}

function providerEstimate(provider, distanceKm, trafficFactor, passengers, providerModifier) {
  const availabilityRaw = Math.round((0.55 + Math.random() * 0.4) * 100);
  const etaMinutes = Math.max(2, Math.round((distanceKm / 0.55) * trafficFactor));
  const baseFare = 3 + distanceKm * (1.4 + passengers * 0.2) * providerModifier;

  return {
    provider,
    priceUsd: Number(baseFare.toFixed(2)),
    distanceKm: Number(distanceKm.toFixed(2)),
    etaMinutes,
    availabilityPct: availabilityRaw
  };
}
