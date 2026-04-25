import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  allHotels: [],       // full unfiltered list from API / mock
  hotels: [],          // currently filtered list shown in search page
  selectedHotel: null,
  isLoading: false,
  error: null,
  filters: {
    city: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
    minPrice: 0,
    maxPrice: 2000,
    stars: [],              // e.g. [3, 4, 5]
    propertyTypes: [],      // e.g. ['hotel', 'resort']
    amenities: [],          // e.g. ['Free WiFi', 'Pool']
    reviewScore: 0,         // minimum rating (0–5)
    sortBy: 'recommended',  // 'recommended'|'price_asc'|'price_desc'|'rating'|'reviews'
  },
};

const hotelSlice = createSlice({
  name: 'hotels',
  initialState,
  reducers: {
    setLoading(state, action) {
      state.isLoading = action.payload;
    },
    setAllHotels(state, action) {
      state.allHotels = action.payload;
      state.hotels = action.payload;
    },
    setHotels(state, action) {
      state.hotels = action.payload;
    },
    setSelectedHotel(state, action) {
      state.selectedHotel = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    },
    setFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters(state) {
      state.filters = initialState.filters;
    },
  },
});

export const {
  setLoading,
  setAllHotels,
  setHotels,
  setSelectedHotel,
  setError,
  setFilters,
  resetFilters,
} = hotelSlice.actions;
export default hotelSlice.reducer;
