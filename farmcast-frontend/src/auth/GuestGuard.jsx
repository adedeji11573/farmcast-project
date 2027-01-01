import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const GuestGuard = ({ token, redirectPath = "/", children }) => {
  if (token) {
    return <Navigate to={redirectPath} replace />;
  } else {
    return children ? children : <Outlet />;
  }
};

export default GuestGuard;
