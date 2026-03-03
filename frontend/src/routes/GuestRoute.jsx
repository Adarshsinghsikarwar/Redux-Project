import { Navigate } from "react-router-dom";

/**
 * GuestRoute — blocks logged-in users from accessing signin/signup.
 * If user is already logged in, redirect them to /profile.
 */
const GuestRoute = ({ children }) => {
  const user = localStorage.getItem("user");
  if (user) {
    return <Navigate to="/profile" replace />;
  }
  return children;
};

export default GuestRoute;
