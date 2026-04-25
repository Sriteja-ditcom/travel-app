import React, { useEffect, useState, useRef } from 'react';
import { useSelector } from 'react-redux';
import { getNearbyAttractions } from '../services/api/openTripMapAPI';
import { haversineDistance, formatDistance, getTransportOptions } from '../utils/haversine';
import { convertPrice, formatPrice } from '../utils/currency';

const TABS = ['Attractions', 'Dining & Cafés', 'Nature & Parks'];
const KINDS_MAP = {
  'Attractions':    ['Historical', 'Museum', 'Amusement', 'Attraction'],
  'Dining & Cafés': ['Restaurant'],
  'Nature & Parks': ['Park', 'Nature', 'Beach'],
};

export default function NearbyAttractions({ hotelLat, hotelLng, city }) {
  const [attractions, setAttractions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('Attractions');
  const [expandedId, setExpandedId] = useState(null);
  const sectionRef = useRef(null);
  const fetchedRef = useRef(false);

  const { selected: currency, exchangeRates: rates } = useSelector((s) => s.currency);

  // Fetch only when this section scrolls into view
  useEffect(() => {
    if (!hotelLat || !hotelLng) return;
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !fetchedRef.current) {
          fetchedRef.current = true;
          setLoading(true);
          getNearbyAttractions(hotelLat, hotelLng)
            .then((data) => {
              const enriched = data.map((a) => ({
                ...a,
                distM: haversineDistance(hotelLat, hotelLng, a.lat, a.lng),
              }));
              enriched.sort((a, b) => a.distM - b.distM);
              setAttractions(enriched);
            })
            .catch(() => setError('Could not load nearby places.'))
            .finally(() => setLoading(false));
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hotelLat, hotelLng]);

  const filteredAttractions = attractions.filter((a) =>
    KINDS_MAP[activeTab]?.includes(a.label)
  );
  const displayList = filteredAttractions.length > 0 ? filteredAttractions : attractions;

  const formatTransportCost = (costUSD) => {
    if (costUSD === 0) return 'Free';
    if (!currency) return `~$${costUSD.toFixed(1)}`;
    const converted = convertPrice(costUSD, rates, currency.code);
    return `~${formatPrice(converted, currency)}`;
  };

  return (
    <div ref={sectionRef} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-2">Nearby Attractions</h2>
      <p className="text-sm text-gray-500 mb-4">Explore popular spots around this hotel</p>

      {/* Tabs */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              activeTab === tab
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Loading skeleton */}
      {loading && (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="animate-pulse flex gap-4">
              <div className="w-20 h-16 bg-gray-200 rounded-xl flex-shrink-0" />
              <div className="flex-1 space-y-2 py-1">
                <div className="h-3.5 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-200 rounded w-1/2" />
                <div className="h-3 bg-gray-200 rounded w-2/3" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error */}
      {error && !loading && (
        <p className="text-center text-gray-400 py-8">{error}</p>
      )}

      {/* Attraction list */}
      {!loading && !error && (
        <div className="space-y-3">
          {displayList.map((attraction) => {
            const transports = getTransportOptions(attraction.distM, city || '');
            const isExpanded = expandedId === attraction.xid;

            return (
              <div
                key={attraction.xid}
                className="border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="flex gap-3 p-4">
                  {/* Image or icon */}
                  <div className="w-20 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center text-3xl">
                    {attraction.image ? (
                      <img
                        src={attraction.image}
                        alt={attraction.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        onError={(e) => { e.target.style.display = 'none'; e.target.parentNode.textContent = attraction.icon; }}
                      />
                    ) : (
                      attraction.icon
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-gray-800 text-sm leading-tight truncate">{attraction.name}</p>
                        <p className="text-xs text-blue-600 font-medium mt-0.5">{attraction.label}</p>
                      </div>
                      <span className="text-xs text-gray-500 font-medium bg-gray-100 px-2 py-0.5 rounded-full whitespace-nowrap flex-shrink-0">
                        📍 {formatDistance(attraction.distM)}
                      </span>
                    </div>

                    {attraction.description && (
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">{attraction.description}</p>
                    )}

                    {/* Best transport preview */}
                    {transports.length > 0 && (
                      <div className="flex items-center gap-1.5 mt-2">
                        <span className="text-xs text-gray-400">Best:</span>
                        <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                          {transports[0].icon} {transports[0].mode} · {transports[0].time} · {transports[0].costLabel}
                        </span>
                        {transports.length > 1 && (
                          <button
                            onClick={() => setExpandedId(isExpanded ? null : attraction.xid)}
                            className="text-xs text-blue-500 hover:underline"
                          >
                            {isExpanded ? 'less' : `+${transports.length - 1} more`}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Expanded transport options */}
                {isExpanded && (
                  <div className="bg-blue-50 border-t border-blue-100 px-4 py-3">
                    <p className="text-xs font-semibold text-blue-700 mb-2">All Transport Options</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {transports.map((t) => (
                        <div key={t.mode} className="bg-white rounded-lg p-2.5 flex items-center gap-3 shadow-sm">
                          <span className="text-lg">{t.icon}</span>
                          <div>
                            <p className="text-xs font-semibold text-gray-700">{t.mode}</p>
                            <p className="text-xs text-gray-500">{t.time} · {formatTransportCost(t.costUSD)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-gray-400 mt-2 italic">* Prices are approximate estimates</p>
                  </div>
                )}
              </div>
            );
          })}

          {displayList.length === 0 && (
            <p className="text-center text-gray-400 py-8">
              No {activeTab.toLowerCase()} found nearby. Try another tab.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
