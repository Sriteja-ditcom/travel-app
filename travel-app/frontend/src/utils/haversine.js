/** Returns distance in meters between two lat/lng coordinates */
export function haversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatDistance(meters) {
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(1)} km`;
}

const INDIAN_CITIES = ['mumbai', 'goa', 'delhi', 'bangalore', 'hyderabad', 'kolkata', 'jaipur', 'pune', 'chennai'];
const METRO_CITIES = ['mumbai', 'delhi', 'new york', 'london', 'paris', 'barcelona', 'singapore', 'tokyo', 'sydney'];

export function getTransportOptions(distanceM, cityName = '') {
  const distanceKm = distanceM / 1000;
  const city = cityName.toLowerCase();
  const isIndia = INDIAN_CITIES.some((c) => city.includes(c));
  const hasMetro = METRO_CITIES.some((c) => city.includes(c));
  const isLondon = city.includes('london');
  const isNewYork = city.includes('new york') || city.includes('nyc');
  const isDubai = city.includes('dubai');

  const options = [];

  // Walking (≤ 2.5 km)
  if (distanceM <= 2500) {
    options.push({
      mode: 'Walk',
      icon: '🚶',
      time: `${Math.ceil(distanceM / 83)} min`,
      costUSD: 0,
      costLabel: 'Free',
    });
  }

  // Auto-rickshaw (India only, ≤ 15 km)
  if (isIndia && distanceKm <= 15) {
    const cost = Math.max(0.5, 0.4 + distanceKm * 0.15);
    options.push({
      mode: 'Auto-rickshaw',
      icon: '🛺',
      time: `${Math.ceil(distanceKm * 3 + 5)} min`,
      costUSD: cost,
      costLabel: `~$${cost.toFixed(1)}`,
    });
  }

  // Metro / Subway (select cities, > 500 m)
  if (hasMetro && distanceM > 500) {
    const fare = isIndia ? 0.3 : isLondon ? 2.8 : isNewYork ? 2.9 : 1.5;
    options.push({
      mode: 'Metro',
      icon: '🚇',
      time: `${Math.ceil(distanceKm * 1.5 + 8)} min`,
      costUSD: fare,
      costLabel: `~$${fare.toFixed(1)}`,
    });
  }

  // Taxi / Cab (always)
  const base = isIndia ? 1.0 : isLondon || isNewYork ? 3.5 : isDubai ? 2.0 : 2.5;
  const perKm = isIndia ? 0.2 : isDubai ? 0.55 : 1.5;
  const taxiCost = base + distanceKm * perKm;
  options.push({
    mode: 'Taxi',
    icon: '🚕',
    time: `${Math.ceil(distanceKm * 2 + 8)} min`,
    costUSD: taxiCost,
    costLabel: `~$${taxiCost.toFixed(1)}`,
  });

  return options;
}
