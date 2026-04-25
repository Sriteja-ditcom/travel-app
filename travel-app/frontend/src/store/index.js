import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import hotelReducer from './slices/hotelSlice';
import postReducer from './slices/postSlice';
import bookingReducer from './slices/bookingSlice';
import currencyReducer from './slices/currencySlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    hotels: hotelReducer,
    posts: postReducer,
    booking: bookingReducer,
    currency: currencyReducer,
  },
});

export default store;
