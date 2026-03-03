import { api } from "../../api/AxiosConfig";
import { toast } from "react-toastify";
import {
  setCurrentUser,
  addToCart,
  removeFromCart,
} from "../reducers/userSlice";

export const asyncSignUp = (data) => async (dispatch) => {
  try {
    await api.post("/users", data);
    toast.success("User created successfully");
  } catch (err) {
    toast.error("Something went wrong");
  }
};

export const asyncSignIn = (data) => async (dispatch) => {
  try {
    const res = await api.get(`/users?email=${data.email}`);
    if (res.data.length > 0) {
      const user = res.data[0];
      if (user.password === data.password) {
        toast.success("User logged in successfully");
        dispatch(setCurrentUser(user));
        localStorage.setItem("user", JSON.stringify(user));
        return user;
      }
    }
    toast.error("Invalid email or password");
    return null;
  } catch (err) {
    toast.error("Something went wrong");
    return null;
  }
};


export const asyncAddToCart = (product) => async (dispatch, getState) => {
  // Get the current logged-in user from Redux
  const user = getState().user.user;

  if (!user) {
    toast.error("Please sign in first");
    return;
  }

  // Check if already in cart (avoid duplicates)
  const alreadyInCart = user.cart.some((item) => item.id === product.id);
  if (alreadyInCart) {
    toast.info("Already in your cart!");
    return;
  }

  // Step 1 — Update Redux state (instant UI update)
  dispatch(addToCart(product));

  // Step 2 — Build the new cart and save to db.json
  const updatedCart = [...user.cart, product];
  try {
    await api.patch(`/users/${user.id}`, { cart: updatedCart });

    // Also update localStorage so the session stays in sync
    const updatedUser = { ...user, cart: updatedCart };
    localStorage.setItem("user", JSON.stringify(updatedUser));

    toast.success("Added to cart!");
  } catch (err) {
    toast.error("Failed to save cart. Try again.");
  }
};

// ── Remove from Cart ─────────────────────────────────────
export const asyncRemoveFromCart =
  (productId) => async (dispatch, getState) => {
    const user = getState().user.user;
    if (!user) return;

    // Step 1 — Update Redux state
    dispatch(removeFromCart(productId));

    // Step 2 — Save updated cart to db.json
    const updatedCart = user.cart.filter((item) => item.id !== productId);
    try {
      await api.patch(`/users/${user.id}`, { cart: updatedCart });
      const updatedUser = { ...user, cart: updatedCart };
      localStorage.setItem("user", JSON.stringify(updatedUser));
    } catch (err) {
      toast.error("Failed to update cart.");
    }
  };
