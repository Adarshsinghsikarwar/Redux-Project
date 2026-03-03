import React from "react";
import { Navigate } from "react-router-dom";

const AuthRoute = ({ children }) => {
  const user = localStorage.getItem("user");
  if (user) {
    return children;
  }
  return <Navigate to="/profile/signin" replace />;
};

export default AuthRoute;
