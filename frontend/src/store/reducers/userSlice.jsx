import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setCurrentUser: (state, action) => {
      state.user = action.payload;
    },
    logout: (state) => {
      state.user = null;
    },
    addToCart: (state, action) => {
      const alreadyIn = state.user.cart.some((i) => i.id === action.payload.id);
      if (!alreadyIn) state.user.cart.push(action.payload);
    },
    removeFromCart: (state, action) => {
      state.user.cart = state.user.cart.filter((i) => i.id !== action.payload);
    },
    addToWishlist: (state, action) => {
      const alreadyIn = state.user.wishlist.some(
        (i) => i.id === action.payload.id,
      );
      if (!alreadyIn) state.user.wishlist.push(action.payload);
    },
    removeFromWishlist: (state, action) => {
      state.user.wishlist = state.user.wishlist.filter(
        (i) => i.id !== action.payload,
      );
    },
    addOrder: (state, action) => {
      state.user.orders.push(action.payload);
      state.user.cart = []; // clear cart after order
    },
  },
});

export default userSlice.reducer;
export const {
  setCurrentUser,
  logout,
  addToCart,
  removeFromCart,
  addToWishlist,
  removeFromWishlist,
  addOrder,
} = userSlice.actions;
