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

export const asyncUpdateProduct = (id, productData) => async (dispatch) => {
  try {
    const res = await api.put(`/products/${id}`, productData);
    dispatch(asyncGetProducts()); // Refresh list to be safe, or use updateProduct
    return res.data;
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const asyncDeleteProduct = (id) => async (dispatch) => {
  try {
    await api.delete(`/products/${id}`);
    dispatch(asyncGetProducts()); // Refresh list
    return true;
  } catch (error) {
    console.log(error);
    return false;
  }
};
