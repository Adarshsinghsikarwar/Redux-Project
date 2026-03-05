import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  asyncAddToWishlist,
  asyncRemoveFromWishlist,
} from "../store/actions/userActions";

/**
 * useWishlist — encapsulates all wishlist business logic
 * Returns: wishlistItems, isWishlisted, addToWishlist, removeFromWishlist
 */
const useWishlist = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.user.user);
  const wishlistItems = user?.wishlist ?? [];

  const isWishlisted = (productId) =>
    wishlistItems.some((item) => item.id === productId);

  const addToWishlist = (product) => {
    if (!user) {
      navigate("/profile/signin");
      return;
    }
    dispatch(asyncAddToWishlist(product));
  };

  const removeFromWishlist = (productId) => {
    dispatch(asyncRemoveFromWishlist(productId));
  };

  return { wishlistItems, isWishlisted, addToWishlist, removeFromWishlist };
};

export default useWishlist;
