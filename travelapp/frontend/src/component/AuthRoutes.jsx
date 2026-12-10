import React from 'react'
import { useAuth } from '../utils/AuthContext'
import { Navigate, Outlet } from 'react-router-dom';

export const AuthRoutes=({adminOnly = false })=> {
  const { user, isAdmin } = useAuth();

  if(!user){
    return <Navigate to="/login" replace />;
  }

  // if (adminOnly && !isAdmin) {
  //   return <Navigate to="/" replace />;
  // }

  return <Outlet/>;
}

