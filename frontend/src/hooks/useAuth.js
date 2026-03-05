import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../store/reducers/userSlice";

/**
 * useAuth — encapsulates auth state and logout logic
 * Returns: user, isLoggedIn, handleLogout
 */
const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.user.user);

  const handleLogout = () => {
    localStorage.removeItem("user");
    dispatch(logout());
    navigate("/profile/signin");
  };

  return {
    user,
    isLoggedIn: !!user,
    handleLogout,
  };
};

export default useAuth;
