import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  isLoading: false,
  error: null,
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload;
    },
    updateProduct: (state, action) => {
      const index = state.products.findIndex((p) => String(p.id) === String(action.payload.id));
      if (index !== -1) {
        state.products[index] = action.payload;
      }
    },
    removeProduct: (state, action) => {
      state.products = state.products.filter((p) => String(p.id) !== String(action.payload));
    },
  },
});

export const { setProducts, updateProduct, removeProduct } = productSlice.actions;
export default productSlice.reducer;
