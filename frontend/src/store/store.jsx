import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./reducers/userSlice";
import productSlice from "./reducers/ProductSlice";

export const store = configureStore({
  reducer: {
    user: userSlice,
    products: productSlice,
  },
});
