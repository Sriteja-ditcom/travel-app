import React from 'react';

const STAR_OPTIONS = [5, 4, 3, 2, 1];
const PROPERTY_TYPES = ['hotel', 'resort', 'hostel', 'apartment', 'villa'];
const AMENITY_OPTIONS = [
  'Free WiFi', 'Pool', 'Spa', 'Gym', 'Parking', 'Restaurant',
  'Bar', 'Beach Access', 'Airport Shuttle', 'Pet Friendly',
  'Room Service', 'Concierge', 'Breakfast Included',
];
const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'price_asc',   label: 'Price: Low to High' },
  { value: 'price_desc',  label: 'Price: High to Low' },
  { value: 'rating',      label: 'Top Rated' },
  { value: 'reviews',     label: 'Most Reviewed' },
];

function Section({ title, children }) {
  return (
    <div className="border-b border-gray-100 pb-4 mb-4 last:border-0">
      <h4 className="font-semibold text-gray-700 mb-3 text-sm uppercase tracking-wide">{title}</h4>
      {children}
    </div>
  );
}

export default function HotelFilters({ filters, onChange, currency }) {
  const sym = currency?.symbol || '$';

  const toggle = (key, value) => {
    const arr = filters[key] || [];
    onChange({
      [key]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value],
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 text-sm">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-base font-bold text-gray-800">Filters</h3>
        <button
          onClick={() =>
            onChange({
              minPrice: 0, maxPrice: 2000, stars: [], propertyTypes: [],
              amenities: [], reviewScore: 0, sortBy: 'recommended',
            })
          }
          className="text-xs text-blue-600 hover:underline"
        >
          Clear all
        </button>
      </div>

      {/* Sort By */}
      <Section title="Sort By">
        <div className="space-y-1.5">
          {SORT_OPTIONS.map((o) => (
            <label key={o.value} className="flex items-center gap-2 cursor-pointer hover:text-blue-600">
              <input
                type="radio"
                name="sortBy"
                value={o.value}
                checked={filters.sortBy === o.value}
                onChange={() => onChange({ sortBy: o.value })}
                className="accent-blue-600"
              />
              <span className={filters.sortBy === o.value ? 'text-blue-600 font-medium' : 'text-gray-600'}>
                {o.label}
              </span>
            </label>
          ))}
        </div>
      </Section>

      {/* Budget */}
      <Section title={`Budget (per night)`}>
        <div className="space-y-3">
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="text-xs text-gray-400 mb-1 block">Min ({sym})</label>
              <input
                type="number"
                min={0}
                max={filters.maxPrice - 1}
                value={filters.minPrice}
                onChange={(e) => onChange({ minPrice: Number(e.target.value) })}
                className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div className="flex-1">
              <label className="text-xs text-gray-400 mb-1 block">Max ({sym})</label>
              <input
                type="number"
                min={filters.minPrice + 1}
                max={5000}
                value={filters.maxPrice}
                onChange={(e) => onChange({ maxPrice: Number(e.target.value) })}
                className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={2000}
            value={filters.maxPrice}
            onChange={(e) => onChange({ maxPrice: Number(e.target.value) })}
            className="w-full accent-blue-600"
          />
          <p className="text-xs text-gray-400 text-center">
            {sym}{filters.minPrice} – {filters.maxPrice >= 2000 ? `${sym}2000+` : `${sym}${filters.maxPrice}`}
          </p>
        </div>
      </Section>

      {/* Star Rating */}
      <Section title="Star Rating">
        <div className="space-y-1.5">
          {STAR_OPTIONS.map((s) => (
            <label key={s} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.stars.includes(s)}
                onChange={() => toggle('stars', s)}
                className="accent-blue-600"
              />
              <span className="text-yellow-500">{'★'.repeat(s)}{'☆'.repeat(5 - s)}</span>
              <span className="text-gray-500 text-xs">{s} star{s > 1 ? 's' : ''}</span>
            </label>
          ))}
        </div>
      </Section>

      {/* Review Score */}
      <Section title="Guest Review Score">
        <div className="space-y-1.5">
          {[4.5, 4.0, 3.5, 3.0].map((score) => {
            const labels = { 4.5: 'Exceptional (4.5+)', 4.0: 'Excellent (4.0+)', 3.5: 'Very Good (3.5+)', 3.0: 'Good (3.0+)' };
            return (
              <label key={score} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="reviewScore"
                  checked={filters.reviewScore === score}
                  onChange={() => onChange({ reviewScore: filters.reviewScore === score ? 0 : score })}
                  className="accent-blue-600"
                />
                <span className={`text-sm ${filters.reviewScore === score ? 'text-blue-600 font-medium' : 'text-gray-600'}`}>
                  {labels[score]}
                </span>
              </label>
            );
          })}
        </div>
      </Section>

      {/* Property Type */}
      <Section title="Property Type">
        <div className="space-y-1.5">
          {PROPERTY_TYPES.map((pt) => (
            <label key={pt} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.propertyTypes.includes(pt)}
                onChange={() => toggle('propertyTypes', pt)}
                className="accent-blue-600"
              />
              <span className="capitalize text-gray-600">{pt}</span>
            </label>
          ))}
        </div>
      </Section>

      {/* Amenities */}
      <Section title="Amenities">
        <div className="space-y-1.5">
          {AMENITY_OPTIONS.map((a) => (
            <label key={a} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.amenities.includes(a)}
                onChange={() => toggle('amenities', a)}
                className="accent-blue-600"
              />
              <span className="text-gray-600">{a}</span>
            </label>
          ))}
        </div>
      </Section>
    </div>
  );
}
