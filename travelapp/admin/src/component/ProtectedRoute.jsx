import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useData } from "../context/DataContext";

const ProtectedRoute = () => {
  const { user, token, loading } = useData();
                      
  // Jab tak localStorage se user load ho raha hai
  if (loading) {
    return <div>Loading...</div>;
  }

  // Login nahi hai
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // User admin nahi hai
  if (user.role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  // Admin hai
  return <Outlet />;
};

export default ProtectedRoute;