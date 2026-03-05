import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  asyncAddToCart,
  asyncRemoveFromCart,
  asyncPlaceOrder,
} from "../store/actions/userActions";

/**
 * useCart — encapsulates all cart business logic
 * Returns: cartItems, total, addToCart, removeFromCart, placeOrder
 */
const useCart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.user.user);
  const cartItems = user?.cart ?? [];

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const addToCart = (product) => {
    if (!user) {
      navigate("/profile/signin");
      return;
    }
    dispatch(asyncAddToCart(product));
  };

  const removeFromCart = (productId) => {
    dispatch(asyncRemoveFromCart(productId));
  };

  const placeOrder = async () => {
    await dispatch(asyncPlaceOrder());
    navigate("/orders");
  };

  return { cartItems, total, addToCart, removeFromCart, placeOrder };
};

export default useCart;
