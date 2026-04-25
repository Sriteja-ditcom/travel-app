import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setFilters } from '../store/slices/hotelSlice';

const FEATURED_DESTINATIONS = [
  { name: 'Bali', image: '🏝️', description: 'Tropical Paradise' },
  { name: 'Paris', image: '🗼', description: 'City of Love' },
  { name: 'Dubai', image: '🏙️', description: 'Luxury Desert' },
  { name: 'Mumbai', image: '🌆', description: 'City of Dreams' },
  { name: 'London', image: '🎡', description: 'Historic Charm' },
  { name: 'Sydney', image: '🌉', description: 'Harbour City' },
  { name: 'Singapore', image: '🦁', description: 'Garden City' },
  { name: 'Barcelona', image: '🏖️', description: 'Art & Culture' },
];

export default function HomePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [city, setCity] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(setFilters({ city }));
    const params = new URLSearchParams({ city });
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    if (guests > 1) params.set('guests', guests);
    navigate(`/hotels/search?${params.toString()}`);
  };

  const goToCity = (cityName) => {
    navigate(`/hotels/search?city=${encodeURIComponent(cityName)}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-600 to-blue-700">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1600&q=80')] bg-cover bg-center opacity-20" />
        <div className="relative max-w-5xl mx-auto px-4 py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4 leading-tight">
            Discover Your Next Adventure
          </h1>
          <p className="text-xl text-blue-100 mb-12">
            Find and book hotels worldwide — the best deals in one place
          </p>

          {/* Search box */}
          <div className="bg-white rounded-2xl shadow-2xl p-5 max-w-4xl mx-auto">
            <form onSubmit={handleSearch}>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-gray-500 mb-1">Destination</label>
                  <input
                    type="text"
                    placeholder="City, country…"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">Check In</label>
                  <input
                    type="date"
                    value={checkIn}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">Check Out</label>
                  <input
                    type="date"
                    value={checkOut}
                    min={checkIn || new Date().toISOString().split('T')[0]}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex flex-col justify-end">
                  <label className="block text-xs font-semibold text-gray-500 mb-1">Guests</label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="mt-3">
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white font-bold py-2.5 rounded-xl hover:bg-blue-700 active:scale-95 transition-all text-sm"
                >
                  🔍 Search Hotels
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Featured Destinations */}
      <div className="bg-gray-50 py-14">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Featured Destinations</h2>
          <p className="text-gray-500 text-sm mb-7">Handpicked destinations loved by travellers</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {FEATURED_DESTINATIONS.map((dest) => (
              <button
                key={dest.name}
                onClick={() => goToCity(dest.name)}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 text-left"
              >
                <div className="text-5xl text-center py-7 bg-gradient-to-br from-blue-50 to-indigo-50">
                  {dest.image}
                </div>
                <div className="p-4">
                  <h3 className="text-base font-bold text-gray-800">{dest.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{dest.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Why us */}
      <div className="bg-white py-14">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-10">Why Book With Us?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { icon: '💸', title: 'Best Price Guarantee', desc: 'We match or beat any price you find online.' },
              { icon: '🔒', title: 'Secure Payments', desc: 'Your payment data is always encrypted and safe.' },
              { icon: '🌍', title: 'Global Inventory', desc: 'Thousands of hotels across 100+ destinations.' },
            ].map((f) => (
              <div key={f.title} className="flex flex-col items-center gap-3">
                <div className="text-4xl">{f.icon}</div>
                <h3 className="font-bold text-gray-800">{f.title}</h3>
                <p className="text-sm text-gray-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
