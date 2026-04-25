import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cart: [],
  totalPrice: 0,
  checkoutStep: 1, // 1: Review, 2: Payment, 3: Confirmation
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      state.cart.push(action.payload);
      state.totalPrice += action.payload.price;
    },
    removeFromCart: (state, action) => {
      const index = state.cart.findIndex((item) => item.id === action.payload);
      if (index !== -1) {
        state.totalPrice -= state.cart[index].price;
        state.cart.splice(index, 1);
      }
    },
    clearCart: (state) => {
      state.cart = [];
      state.totalPrice = 0;
    },
    setCheckoutStep: (state, action) => {
      state.checkoutStep = action.payload;
    },
  },
});

export const { addToCart, removeFromCart, clearCart, setCheckoutStep } = bookingSlice.actions;
export default bookingSlice.reducer;
