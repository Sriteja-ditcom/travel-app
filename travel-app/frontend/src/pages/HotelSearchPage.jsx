import { useState, useEffect, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setAllHotels, setLoading } from '../store/slices/hotelSlice';
import { hotelAPI } from '../services/api/apiClient';
import { openCurrencySelector } from '../store/slices/currencySlice';
import { formatPriceFromUSD } from '../utils/currency';
import HotelCard from '../components/HotelCard';
import HotelFilters from '../components/HotelFilters';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';

const DEFAULT_FILTERS = {
  minPrice: 0,
  maxPrice: 2000,
  stars: [],
  propertyTypes: [],
  amenities: [],
  reviewScore: 0,
  sortBy: 'recommended',
};

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden flex animate-pulse">
      <div className="sm:w-52 w-full h-44 sm:h-36 bg-gray-200 flex-shrink-0" />
      <div className="flex-1 p-4 space-y-3">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-3 bg-gray-200 rounded w-1/2" />
        <div className="h-3 bg-gray-200 rounded w-2/3" />
        <div className="flex gap-2 mt-2">
          <div className="h-5 bg-gray-200 rounded-full w-16" />
          <div className="h-5 bg-gray-200 rounded-full w-16" />
        </div>
      </div>
    </div>
  );
}

export default function HotelSearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();

  const { allHotels, isLoading } = useSelector((s) => s.hotels);
  const { selected: currency, exchangeRates: rates } = useSelector((s) => s.currency);

  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [showFilters, setShowFilters] = useState(false);
  const [hasFetched, setHasFetched] = useState(false);

  // Search bar state
  const [searchCity, setSearchCity] = useState(searchParams.get('city') || '');
  const [checkIn, setCheckIn]     = useState(searchParams.get('checkIn') || '');
  const [checkOut, setCheckOut]   = useState(searchParams.get('checkOut') || '');
  const [guests, setGuests]       = useState(Number(searchParams.get('guests')) || 1);

  const cityParam = searchParams.get('city') || '';

  // Fetch hotels when city changes
  useEffect(() => {
    const fetch = async () => {
      dispatch(setLoading(true));
      try {
        const res = await hotelAPI.getHotelsByLocation(cityParam);
        dispatch(setAllHotels(res.data.data || []));
      } catch (err) {
        console.error('Hotel fetch error:', err);
        dispatch(setAllHotels([]));
      } finally {
        dispatch(setLoading(false));
        setHasFetched(true);
      }
    };
    fetch();
  }, [cityParam, dispatch]);

  // Client-side filter + sort pipeline
  const filteredHotels = useMemo(() => {
    let result = [...allHotels];

    if (filters.minPrice > 0)
      result = result.filter((h) => h.pricePerNight >= filters.minPrice);
    if (filters.maxPrice < 2000)
      result = result.filter((h) => h.pricePerNight <= filters.maxPrice);
    if (filters.stars.length)
      result = result.filter((h) => filters.stars.includes(h.stars));
    if (filters.propertyTypes.length)
      result = result.filter((h) => filters.propertyTypes.includes(h.propertyType));
    if (filters.amenities.length)
      result = result.filter((h) =>
        filters.amenities.every((a) => (h.amenities || []).includes(a))
      );
    if (filters.reviewScore > 0)
      result = result.filter((h) => (h.rating || 0) >= filters.reviewScore);

    switch (filters.sortBy) {
      case 'price_asc':  result.sort((a, b) => a.pricePerNight - b.pricePerNight); break;
      case 'price_desc': result.sort((a, b) => b.pricePerNight - a.pricePerNight); break;
      case 'rating':     result.sort((a, b) => (b.rating || 0) - (a.rating || 0)); break;
      case 'reviews':    result.sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0)); break;
      default: break; // recommended — keep API order
    }

    return result;
  }, [allHotels, filters]);

  const { visibleItems, sentinelRef, hasMore, total } = useInfiniteScroll(filteredHotels);

  const handleFilterChange = useCallback((patch) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = { city: searchCity };
    if (checkIn)  params.checkIn  = checkIn;
    if (checkOut) params.checkOut = checkOut;
    if (guests > 1) params.guests = guests;
    setSearchParams(params);
  };

  const activeFilterCount =
    (filters.stars.length || 0) +
    (filters.propertyTypes.length || 0) +
    (filters.amenities.length || 0) +
    (filters.reviewScore > 0 ? 1 : 0) +
    (filters.minPrice > 0 || filters.maxPrice < 2000 ? 1 : 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Bar */}
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <form onSubmit={handleSearch} className="flex flex-wrap gap-2 items-end">
            <div className="flex-1 min-w-[150px]">
              <label className="text-xs text-gray-500 font-medium block mb-1">Destination</label>
              <input
                type="text"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                placeholder="City, country..."
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="w-36">
              <label className="text-xs text-gray-500 font-medium block mb-1">Check-in</label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="w-36">
              <label className="text-xs text-gray-500 font-medium block mb-1">Check-out</label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="w-24">
              <label className="text-xs text-gray-500 font-medium block mb-1">Guests</label>
              <input
                type="number"
                min={1}
                max={20}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              type="submit"
              className="bg-blue-600 text-white font-semibold px-5 py-2 rounded-xl hover:bg-blue-700 transition text-sm"
            >
              🔍 Search
            </button>
            {/* Currency button */}
            <button
              type="button"
              onClick={() => dispatch(openCurrencySelector())}
              className="border border-gray-200 text-gray-700 px-3 py-2 rounded-xl text-sm hover:bg-gray-50 flex items-center gap-1.5"
              title="Change currency"
            >
              {currency ? `${currency.flag} ${currency.code}` : '💱 Currency'}
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Page heading */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-gray-800">
              Hotels{cityParam ? ` in ${cityParam}` : ''}
            </h1>
            {!isLoading && (
              <p className="text-sm text-gray-500 mt-0.5">
                {filteredHotels.length} properties found
              </p>
            )}
          </div>
          {/* Mobile filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2 text-sm font-medium hover:bg-gray-50"
          >
            ⚙️ Filters
            {activeFilterCount > 0 && (
              <span className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        <div className="flex gap-6">
          {/* Filters sidebar */}
          <aside className={`w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden'} lg:block`}>
            <div className="sticky top-24">
              <HotelFilters filters={filters} onChange={handleFilterChange} currency={currency} />
            </div>
          </aside>

          {/* Hotel list */}
          <main className="flex-1 min-w-0">
            {/* Active filter chips */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {filters.stars.map((s) => (
                  <Chip key={`star-${s}`} label={`${s}★`} onRemove={() => handleFilterChange({ stars: filters.stars.filter((x) => x !== s) })} />
                ))}
                {filters.propertyTypes.map((pt) => (
                  <Chip key={`pt-${pt}`} label={pt} onRemove={() => handleFilterChange({ propertyTypes: filters.propertyTypes.filter((x) => x !== pt) })} />
                ))}
                {filters.amenities.map((a) => (
                  <Chip key={`a-${a}`} label={a} onRemove={() => handleFilterChange({ amenities: filters.amenities.filter((x) => x !== a) })} />
                ))}
                {filters.reviewScore > 0 && (
                  <Chip label={`Score ≥ ${filters.reviewScore}`} onRemove={() => handleFilterChange({ reviewScore: 0 })} />
                )}
                {(filters.minPrice > 0 || filters.maxPrice < 2000) && (
                  <Chip
                    label={`${formatPriceFromUSD(filters.minPrice, rates, currency)} – ${filters.maxPrice >= 2000 ? 'any' : formatPriceFromUSD(filters.maxPrice, rates, currency)}`}
                    onRemove={() => handleFilterChange({ minPrice: 0, maxPrice: 2000 })}
                  />
                )}
                <button onClick={() => setFilters(DEFAULT_FILTERS)} className="text-xs text-red-500 hover:underline px-1">
                  Clear all
                </button>
              </div>
            )}

            {/* Loading state */}
            {isLoading && (
              <div className="space-y-4">
                {Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={i} />)}
              </div>
            )}

            {/* Empty state — only show after first fetch to avoid pre-load flash */}
            {!isLoading && hasFetched && filteredHotels.length === 0 && (
              <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                <p className="text-5xl mb-4">🏨</p>
                <h3 className="text-lg font-bold text-gray-700 mb-2">No hotels found</h3>
                <p className="text-gray-400 text-sm mb-4">Try adjusting your filters or searching a different city.</p>
                <button
                  onClick={() => { setFilters(DEFAULT_FILTERS); setSearchParams({}); }}
                  className="bg-blue-600 text-white px-5 py-2 rounded-xl text-sm font-medium hover:bg-blue-700"
                >
                  Show all hotels
                </button>
              </div>
            )}

            {/* Hotels list */}
            {!isLoading && visibleItems.length > 0 && (
              <>
                <div className="space-y-4">
                  {visibleItems.map((hotel) => (
                    <HotelCard key={hotel._id} hotel={hotel} />
                  ))}
                </div>

                {/* Infinite scroll sentinel */}
                {hasMore && (
                  <div ref={sentinelRef} className="pt-6 pb-2 flex justify-center">
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <span className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                      Loading more hotels…
                    </div>
                  </div>
                )}

                {!hasMore && total > 8 && (
                  <p className="text-center text-gray-400 text-sm py-6">
                    All {total} properties loaded
                  </p>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

function Chip({ label, onRemove }) {
  return (
    <span className="flex items-center gap-1 bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full">
      {label}
      <button onClick={onRemove} className="hover:text-blue-900 font-bold">×</button>
    </span>
  );
}
