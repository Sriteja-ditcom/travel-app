import axios from 'axios';

const BASE = 'https://api.opentripmap.com/0.1/en/places';
const API_KEY = import.meta.env.VITE_OPENTRIPMAP_API_KEY || '';

function classifyKinds(kinds = '') {
  const k = kinds.toLowerCase();
  if (k.includes('museum'))                            return { label: 'Museum',        icon: '🏛️' };
  if (k.includes('beach'))                             return { label: 'Beach',          icon: '🏖️' };
  if (k.includes('restaurant') || k.includes('food')) return { label: 'Restaurant',     icon: '🍽️' };
  if (k.includes('park') || k.includes('garden'))     return { label: 'Park',           icon: '🌳' };
  if (k.includes('natural'))                          return { label: 'Nature',         icon: '🌿' };
  if (k.includes('religion') || k.includes('church')) return { label: 'Temple/Church',  icon: '⛪' };
  if (k.includes('amusement'))                        return { label: 'Amusement',      icon: '🎡' };
  if (k.includes('sport'))                            return { label: 'Sport',          icon: '⚽' };
  if (k.includes('transport'))                        return { label: 'Transport',      icon: '🚇' };
  if (k.includes('historic') || k.includes('arch'))   return { label: 'Historical',     icon: '🏛️' };
  return { label: 'Attraction', icon: '📍' };
}

export async function getNearbyAttractions(lat, lng) {
  if (!API_KEY) return getMockAttractions(lat, lng);

  try {
    const { data: places } = await axios.get(`${BASE}/radius`, {
      params: { radius: 2000, lon: lng, lat, kinds: 'interesting_places', limit: 12, format: 'json', apikey: API_KEY },
      timeout: 10000,
    });

    if (!places?.length) return getMockAttractions(lat, lng);

    const details = await Promise.all(
      places.slice(0, 8).map(async (p) => {
        try {
          const { data: d } = await axios.get(`${BASE}/xid/${p.xid}`, {
            params: { apikey: API_KEY },
            timeout: 8000,
          });
          const { label, icon } = classifyKinds(d.kinds);
          return {
            xid: p.xid,
            name: d.name || p.name || 'Unnamed Place',
            lat: p.point.lat,
            lng: p.point.lon,
            dist: p.dist,
            label,
            icon,
            image: d.preview?.source ?? null,
            description: d.info?.descr?.slice(0, 150) ?? '',
            wikipedia: d.wikipedia ?? null,
          };
        } catch {
          const { label, icon } = classifyKinds(p.kinds);
          return {
            xid: p.xid,
            name: p.name || 'Unnamed Place',
            lat: p.point.lat,
            lng: p.point.lon,
            dist: p.dist,
            label,
            icon,
            image: null,
            description: '',
            wikipedia: null,
          };
        }
      })
    );
    return details.filter((a) => a.name && a.name !== 'Unnamed Place');
  } catch (err) {
    console.warn('OpenTripMap failed:', err.message);
    return getMockAttractions(lat, lng);
  }
}

function getMockAttractions(lat, lng) {
  return [
    { xid: 'm1', name: 'City Landmark',         lat: lat + 0.005, lng: lng + 0.005, dist: 650,  label: 'Historical',    icon: '🏛️', image: null, description: 'A famous city landmark worth visiting.' },
    { xid: 'm2', name: 'Local Art Museum',       lat: lat + 0.008, lng: lng - 0.003, dist: 1100, label: 'Museum',        icon: '🏛️', image: null, description: 'Features regional art and cultural exhibits.' },
    { xid: 'm3', name: 'Central Gardens',        lat: lat - 0.006, lng: lng + 0.007, dist: 1400, label: 'Park',          icon: '🌳', image: null, description: 'Beautiful park perfect for morning walks.' },
    { xid: 'm4', name: 'Waterfront Promenade',   lat: lat + 0.003, lng: lng + 0.010, dist: 950,  label: 'Nature',        icon: '🌿', image: null, description: 'Scenic waterfront area with dining options.' },
    { xid: 'm5', name: 'Heritage Temple/Church', lat: lat - 0.004, lng: lng - 0.006, dist: 1750, label: 'Temple/Church', icon: '⛪', image: null, description: 'Historic religious site with stunning architecture.' },
    { xid: 'm6', name: 'Food & Market Street',   lat: lat + 0.002, lng: lng - 0.009, dist: 820,  label: 'Restaurant',    icon: '🍽️', image: null, description: 'Vibrant street food scene and local market.' },
    { xid: 'm7', name: 'City Beach / Lake',      lat: lat - 0.009, lng: lng + 0.004, dist: 2100, label: 'Beach',         icon: '🏖️', image: null, description: 'Popular recreational waterfront spot.' },
    { xid: 'm8', name: 'Entertainment District', lat: lat + 0.011, lng: lng + 0.002, dist: 1950, label: 'Amusement',     icon: '🎡', image: null, description: 'Nightlife, shopping, and entertainment zone.' },
  ];
}
