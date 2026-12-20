import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.find(
        (item) => item.name === action.payload.name
      );

      if (existingItem) {
        existingItem.quantity =
          Number(existingItem.quantity || 1) +
          Number(action.payload.quantity || 1);
      } else {
        state.push({
          ...action.payload,
          price: Number(action.payload.price),
          quantity: Number(action.payload.quantity) || 1,
        });
      }
    },

    incrementQuantity: (state, action) => {
      const item = state.find(
        (item) => item.name === action.payload.name
      );
      if (item) item.quantity++;
    },

    decrementQuantity: (state, action) => {
      const item = state.find(
        (item) => item.name === action.payload.name
      );
      if (item && item.quantity > 1) item.quantity--;
    },

    removeFromCart: (state, action) => {
      return state.filter(
        (item) => item.name !== action.payload.name
      );
    },

    clearCart: () => {
      return [];
    },
  },
});

export const {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;