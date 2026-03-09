import React, { useContext } from "react";
import { WaterlineContext } from "../../stores/WaterlineContext";
import { Navigate, Outlet } from "react-router";

const ProtectedRoute = () => {
  const { authStore } = useContext(WaterlineContext);

  if (!authStore.isLoggedIn) {
    return <Navigate to="/auth" replace />;
  }
  return <Outlet />;
};

export default ProtectedRoute;
