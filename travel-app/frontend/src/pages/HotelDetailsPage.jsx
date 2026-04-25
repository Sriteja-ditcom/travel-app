import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { setSelectedHotel, setLoading } from '../store/slices/hotelSlice';
import { addToCart } from '../store/slices/bookingSlice';
import { hotelAPI } from '../services/api/apiClient';
import { formatPriceFromUSD } from '../utils/currency';
import NearbyAttractions from '../components/NearbyAttractions';

const AMENITY_ICONS = {
  'Free WiFi': '📶', 'Pool': '🏊', 'Spa': '💆', 'Gym': '🏋️',
  'Parking': '🅿️', 'Restaurant': '🍽️', 'Bar': '🍸', 'Beach Access': '🏖️',
  'Airport Shuttle': '🚌', 'Breakfast Included': '🍳', 'Private Beach': '🌊',
  'Butler Service': '🛎️', 'Concierge': '🗝️', 'Room Service': '🍱',
  'Kids Club': '🧒', 'Water Sports': '🤿', 'Golf Course': '⛳',
};

export default function HotelDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedHotel, isLoading } = useSelector((s) => s.hotels);
  const { selected: currency, exchangeRates: rates } = useSelector((s) => s.currency);
  const { isAuthenticated } = useSelector((s) => s.auth);

  const [selectedRoom, setSelectedRoom] = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const [checkIn, setCheckIn]   = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests]     = useState(1);

  useEffect(() => {
    const fetch = async () => {
      dispatch(setLoading(true));
      try {
        const res = await hotelAPI.getHotelById(id);
        dispatch(setSelectedHotel(res.data.data));
      } catch (err) {
        console.error('Hotel detail fetch error:', err);
      } finally {
        dispatch(setLoading(false));
      }
    };
    fetch();
  }, [id, dispatch]);

  if (isLoading || !selectedHotel) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500">Loading hotel details…</p>
        </div>
      </div>
    );
  }

  const hotel = selectedHotel;
  const priceToShow = selectedRoom
    ? formatPriceFromUSD(selectedRoom.price, rates, currency)
    : formatPriceFromUSD(hotel.pricePerNight, rates, currency);
  const stars = hotel.stars || Math.round(hotel.rating || 3);

  const nights = (() => {
    if (!checkIn || !checkOut) return 1;
    const diff = (new Date(checkOut) - new Date(checkIn)) / 86400000;
    return diff > 0 ? diff : 1;
  })();

  const basePrice = selectedRoom ? selectedRoom.price : hotel.pricePerNight;
  const totalUSD = basePrice * nights;

  const handleReserve = () => {
    if (!checkIn || !checkOut) {
      toast.error('Please select check-in and check-out dates');
      return;
    }
    if (!isAuthenticated) {
      toast.error('Please log in to make a reservation');
      navigate('/login');
      return;
    }
    dispatch(addToCart({
      id: `${hotel._id}-${Date.now()}`,
      hotelId: hotel._id,
      name: hotel.name,
      roomType: selectedRoom?.roomType || hotel.rooms?.[0]?.roomType || 'Standard Room',
      location: `${hotel.location?.city}, ${hotel.location?.country}`,
      image: hotel.images?.[0],
      checkIn,
      checkOut,
      nights,
      guests,
      pricePerNight: selectedRoom?.price || hotel.pricePerNight,
      price: totalUSD,
    }));
    toast.success('Room reserved! Proceeding to checkout…');
    navigate('/checkout');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 text-sm text-gray-500 flex gap-2">
          <button onClick={() => navigate(-1)} className="hover:text-blue-600">← Hotels</button>
          <span>/</span>
          <span className="text-gray-800 font-medium">{hotel.name}</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 pt-6">
        {/* Header */}
        <div className="mb-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{hotel.name}</h1>
              <div className="flex items-center flex-wrap gap-3 mt-2">
                <span className="text-yellow-400 text-lg">{'★'.repeat(Math.min(stars, 5))}</span>
                <span className="bg-blue-600 text-white text-sm font-bold px-2 py-0.5 rounded-lg">
                  {(hotel.rating || 0).toFixed(1)} / 5
                </span>
                <span className="text-gray-500 text-sm">{(hotel.reviewCount || 0).toLocaleString()} reviews</span>
                <span className="text-gray-500 text-sm">📍 {hotel.location?.address}, {hotel.location?.city}, {hotel.location?.country}</span>
                <span className="capitalize text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{hotel.propertyType}</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-blue-600">{formatPriceFromUSD(hotel.pricePerNight, rates, currency)}</p>
              <p className="text-xs text-gray-400">starting price / night</p>
            </div>
          </div>
        </div>

        {/* Photo Gallery */}
        <div className="mb-6">
          <div className="relative h-80 rounded-2xl overflow-hidden mb-2 bg-gray-200">
            <img
              src={hotel.images?.[activeImg] || hotel.images?.[0]}
              alt={hotel.name}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80'; }}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {(hotel.images || []).map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImg(idx)}
                className={`flex-shrink-0 w-20 h-14 rounded-xl overflow-hidden border-2 transition-all ${activeImg === idx ? 'border-blue-500' : 'border-transparent opacity-70 hover:opacity-100'}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* About */}
            <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold mb-3">About this property</h2>
              <p className="text-gray-600 leading-relaxed">{hotel.description}</p>
            </section>

            {/* Amenities */}
            <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold mb-4">Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {(hotel.amenities || []).map((a) => (
                  <div key={a} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-lg">{AMENITY_ICONS[a] || '✓'}</span>
                    <span>{a}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Rooms */}
            <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold mb-4">Available Rooms</h2>
              <div className="space-y-3">
                {(hotel.rooms || []).map((room, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedRoom(room)}
                    className={`border-2 rounded-xl p-4 cursor-pointer transition-all hover:shadow-md ${
                      selectedRoom?.roomType === room.roomType
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-100 hover:border-blue-200'
                    }`}
                  >
                    <div className="flex justify-between items-start flex-wrap gap-3">
                      <div>
                        <h3 className="font-semibold text-gray-800">{room.roomType}</h3>
                        <p className="text-sm text-gray-500 mt-0.5">
                          👥 Up to {room.capacity} guests · {room.available} left
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-blue-600">
                          {formatPriceFromUSD(room.price, rates, currency)}
                        </p>
                        <p className="text-xs text-gray-400">per night</p>
                      </div>
                    </div>
                    {selectedRoom?.roomType === room.roomType && (
                      <p className="text-xs text-blue-600 mt-2 font-medium">✓ Selected</p>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Nearby Attractions */}
            <NearbyAttractions
              hotelLat={hotel.location?.lat}
              hotelLng={hotel.location?.lng}
              city={hotel.location?.city}
            />
          </div>

          {/* Booking widget */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sticky top-20">
              <h3 className="font-bold text-gray-800 mb-4">Book this hotel</h3>

              <div className="space-y-3 mb-4">
                <div>
                  <label className="text-xs text-gray-500 font-medium block mb-1">Check-in</label>
                  <input
                    type="date"
                    value={checkIn}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 font-medium block mb-1">Check-out</label>
                  <input
                    type="date"
                    value={checkOut}
                    min={checkIn || new Date().toISOString().split('T')[0]}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 font-medium block mb-1">Guests</label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Room selected indicator */}
              {selectedRoom && (
                <div className="bg-blue-50 rounded-xl p-3 mb-4 text-sm">
                  <p className="text-blue-700 font-medium">Room: {selectedRoom.roomType}</p>
                </div>
              )}

              {/* Price breakdown */}
              <div className="border-t border-gray-100 pt-4 space-y-2 mb-4">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{priceToShow} × {nights} night{nights > 1 ? 's' : ''}</span>
                  <span>{formatPriceFromUSD(totalUSD, rates, currency)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Taxes & fees (10%)</span>
                  <span>{formatPriceFromUSD(totalUSD * 0.1, rates, currency)}</span>
                </div>
                <div className="flex justify-between font-bold text-gray-800 text-base pt-2 border-t border-gray-100">
                  <span>Total</span>
                  <span className="text-blue-600">{formatPriceFromUSD(totalUSD * 1.1, rates, currency)}</span>
                </div>
              </div>

              <button
                onClick={handleReserve}
                className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 active:scale-95 transition-all"
              >
                Reserve Now
              </button>
              <p className="text-xs text-gray-400 text-center mt-2">Free cancellation · No prepayment needed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
