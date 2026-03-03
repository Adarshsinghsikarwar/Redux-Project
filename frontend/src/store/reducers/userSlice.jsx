import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    // Called after login — saves the full user object
    setCurrentUser: (state, action) => {
      state.user = action.payload;
    },

    // Called after logout
    logout: (state) => {
      state.user = null;
    },

    // Add a product to the cart array inside the user object
    addToCart: (state, action) => {
      const product = action.payload;
      // Avoid duplicates — if already in cart, skip
      const alreadyInCart = state.user.cart.some(
        (item) => item.id === product.id,
      );
      if (!alreadyInCart) {
        state.user.cart.push(product);
      }
    },

    // Remove a product from the cart by its id
    removeFromCart: (state, action) => {
      const productId = action.payload;
      state.user.cart = state.user.cart.filter((item) => item.id !== productId);
    },
  },
});

export default userSlice.reducer;
export const { setCurrentUser, logout, addToCart, removeFromCart } =
  userSlice.actions;
