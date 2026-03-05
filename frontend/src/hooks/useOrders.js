import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { asyncPlaceOrder } from "../store/actions/userActions";

/**
 * useOrders — encapsulates orders business logic
 * Returns: orders, placeOrder
 */
const useOrders = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.user.user);
  const orders = user?.orders ?? [];

  const placeOrder = async () => {
    await dispatch(asyncPlaceOrder());
    navigate("/orders");
  };

  return { orders, placeOrder };
};

export default useOrders;
