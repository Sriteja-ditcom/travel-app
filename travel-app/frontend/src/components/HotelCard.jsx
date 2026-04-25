import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { formatPriceFromUSD } from '../utils/currency';

const AMENITY_ICONS = {
  'Free WiFi': '📶', 'Pool': '🏊', 'Spa': '💆', 'Gym': '🏋️',
  'Parking': '🅿️', 'Restaurant': '🍽️', 'Bar': '🍸', 'Beach Access': '🏖️',
  'Airport Shuttle': '🚌', 'Breakfast Included': '🍳', 'Private Beach': '🌊',
};

export default function HotelCard({ hotel }) {
  const navigate = useNavigate();
  const { selected: currency, exchangeRates: rates } = useSelector((s) => s.currency);

  const topAmenities = (hotel.amenities || []).slice(0, 3);
  const extraAmenities = (hotel.amenities || []).length - 3;
  const stars = hotel.stars || Math.round(hotel.rating || 3);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-200 flex flex-col sm:flex-row">
      {/* Image */}
      <div className="sm:w-52 w-full h-44 sm:h-auto flex-shrink-0 relative overflow-hidden bg-gray-200">
        <img
          src={hotel.images?.[0] || 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80'}
          alt={hotel.name}
          loading="lazy"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80';
          }}
        />
        <span className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-gray-700 text-xs font-medium px-2 py-0.5 rounded-full capitalize shadow-sm">
          {hotel.propertyType || 'hotel'}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 flex flex-col justify-between min-w-0">
        <div>
          {/* Name & Score */}
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-bold text-gray-800 text-base leading-tight">{hotel.name}</h3>
            <div className="flex-shrink-0 bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-lg">
              {(hotel.rating || 0).toFixed(1)}
            </div>
          </div>

          {/* Stars */}
          <div className="flex items-center gap-1 mb-1">
            <span className="text-yellow-400 text-sm">{'★'.repeat(Math.min(stars, 5))}</span>
            <span className="text-gray-200 text-sm">{'★'.repeat(Math.max(5 - stars, 0))}</span>
            <span className="text-xs text-gray-400 ml-1">({(hotel.reviewCount || 0).toLocaleString()} reviews)</span>
          </div>

          {/* Location */}
          <p className="text-gray-500 text-xs mb-2 truncate">
            📍 {hotel.location?.city}, {hotel.location?.country}
          </p>

          {/* Amenities */}
          {topAmenities.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-2">
              {topAmenities.map((a) => (
                <span key={a} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                  {AMENITY_ICONS[a] || '✓'} {a}
                </span>
              ))}
              {extraAmenities > 0 && (
                <span className="text-xs text-gray-400 px-1 self-center">+{extraAmenities} more</span>
              )}
            </div>
          )}
        </div>

        {/* Price & CTA */}
        <div className="flex items-end justify-between pt-2 border-t border-gray-50 mt-2">
          <div>
            <p className="text-xl font-bold text-blue-600">
              {formatPriceFromUSD(hotel.pricePerNight, rates, currency)}
            </p>
            <p className="text-xs text-gray-400">per night</p>
          </div>
          <button
            onClick={() => navigate(`/hotels/${hotel._id}`)}
            className="bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-blue-700 active:scale-95 transition-all"
          >
            View Deal
          </button>
        </div>
      </div>
    </div>
  );
}
