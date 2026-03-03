import { api } from "../../api/AxiosConfig";
import { setProducts } from "../reducers/ProductSlice";

export const asyncGetProducts = () => async (dispatch) => {
  try {
    const res = await api.get("/products");
    dispatch(setProducts(res.data));
  } catch (error) {
    console.log(error);
  }
};

// Only used as a fallback when navigating directly to /product/:id
// (i.e. products haven't been loaded into Redux yet)
export const asyncGetProduct = (id) => async () => {
  try {
    const res = await api.get(`/products/${id}`);
    return res.data;
  } catch (error) {
    console.log(error);
    return null;
  }
};
