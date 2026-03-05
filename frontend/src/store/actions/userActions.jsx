import { api } from "../../api/AxiosConfig";
import { toast } from "react-toastify";
import {
  setCurrentUser,
  addToCart,
  removeFromCart,
  addToWishlist,
  removeFromWishlist,
  addOrder,
} from "../reducers/userSlice";

const syncStorage = (user) => {
  localStorage.setItem("user", JSON.stringify(user));
};


export const asyncSignUp = (data) => async () => {
  try {
    await api.post("/users", data);
    toast.success("Account created! Please sign in.");
  } catch {
    toast.error("Sign up failed.");
  }
};

export const asyncSignIn = (data) => async (dispatch) => {
  try {
    const res = await api.get(`/users?email=${data.email}`);
    const user = res.data[0];
    if (user && user.password === data.password) {
      dispatch(setCurrentUser(user));
      syncStorage(user);
      toast.success("Welcome back!");
      return user;
    }
    toast.error("Invalid email or password.");
    return null;
  } catch {
    toast.error("Something went wrong.");
    return null;
  }
};

export const asyncAddToCart = (product) => async (dispatch, getState) => {
  const user = getState().user.user;
  if (!user) {
    toast.error("Please sign in first.");
    return;
  }

  if (user.cart.some((i) => i.id === product.id)) {
    toast.info("Already in your cart!");
    return;
  }

  dispatch(addToCart(product)); 
  const updatedCart = [...user.cart, product];
  try {
    await api.patch(`/users/${user.id}`, { cart: updatedCart }); 
    syncStorage({ ...user, cart: updatedCart }); 
    toast.success("Added to cart!");
  } catch {
    toast.error("Failed to save cart.");
  }
};

export const asyncRemoveFromCart =
  (productId) => async (dispatch, getState) => {
    const user = getState().user.user;
    if (!user) return;

    dispatch(removeFromCart(productId));
    const updatedCart = user.cart.filter((i) => i.id !== productId);
    try {
      await api.patch(`/users/${user.id}`, { cart: updatedCart });
      syncStorage({ ...user, cart: updatedCart });
    } catch {
      toast.error("Failed to update cart.");
    }
  };

export const asyncAddToWishlist = (product) => async (dispatch, getState) => {
  const user = getState().user.user;
  if (!user) {
    toast.error("Please sign in first.");
    return;
  }

  if (user.wishlist.some((i) => i.id === product.id)) {
    toast.info("Already in your wishlist!");
    return;
  }

  dispatch(addToWishlist(product));
  const updatedWishlist = [...user.wishlist, product];
  try {
    await api.patch(`/users/${user.id}`, { wishlist: updatedWishlist });
    syncStorage({ ...user, wishlist: updatedWishlist });
    toast.success("Saved to wishlist!");
  } catch {
    toast.error("Failed to save wishlist.");
  }
};

export const asyncRemoveFromWishlist =
  (productId) => async (dispatch, getState) => {
    const user = getState().user.user;
    if (!user) return;

    dispatch(removeFromWishlist(productId));
    const updatedWishlist = user.wishlist.filter((i) => i.id !== productId);
    try {
      await api.patch(`/users/${user.id}`, { wishlist: updatedWishlist });
      syncStorage({ ...user, wishlist: updatedWishlist });
      toast.success("Removed from wishlist.");
    } catch {
      toast.error("Failed to update wishlist.");
    }
  };

export const asyncPlaceOrder = () => async (dispatch, getState) => {
  const user = getState().user.user;
  if (!user || user.cart.length === 0) {
    toast.error("Your cart is empty!");
    return;
  }

  const newOrder = {
    id: Date.now(),
    items: [...user.cart],
    total: user.cart.reduce((sum, item) => sum + item.price, 0),
    date: new Date().toISOString(),
    status: "Confirmed",
  };

  dispatch(addOrder(newOrder)); // 1. update Redux (also clears cart)
  const updatedOrders = [...user.orders, newOrder];
  try {
    await api.patch(`/users/${user.id}`, { orders: updatedOrders, cart: [] }); // 2. save to db.json
    syncStorage({ ...user, orders: updatedOrders, cart: [] }); // 3. sync localStorage
    toast.success("Order placed successfully! 🎉");
  } catch {
    toast.error("Failed to place order.");
  }
};
