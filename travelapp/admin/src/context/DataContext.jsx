import axios from 'axios';
import React from 'react'
import { useRef } from 'react';
import { useEffect } from 'react';
import { useContext } from 'react';
import { Children } from 'react';
import { useState } from 'react';
import { createContext } from 'react'
import { API } from '../utils/api';

export const contextData = createContext();

function DataContext({ children }) {
  const [token, setToken] = useState(localStorage.getItem("adminToken") || null);
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("adminUser");
    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (e) {
      return null;
    } 
  });

  //notification handle state
  const [isopen, setIsopen] = useState(false);

  //profile state
  const [isprofile, setIsprofile] = useState(false);
  const drawerRef = useRef();

  const [showModel, setShowModel] = useState(false);
  const [showModela, setShowModela] = useState(false);

  const handleOpen = () => {
    setShowModel(true);
    setShowModela(true);
  }

  const handleClose = () => {
    setShowModela(false);
    setShowModel(false);
  }


  const handelOpen = () => {
    setIsopen(prev => prev !== true);
    setIsprofile(false);
  };
  const handleClick = () => {
    setIsprofile(prev => prev !== true);
    setIsopen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target)) {
        setIsopen(false); // Close your drawer
        setIsprofile(false); // Close your drawer
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const adminLogin = async (email, password) => {
    try {
      const res = await axios.post("http://localhost:5000/api/user/login",
        {
          email,
          password,
        }
      );

      const { token, user } = res.data.data;

      // Check admin role
      if (user.role !== "admin") {
        return {
          success: false,
          message: "Only admin can login here",
        };
      }

      // Save in state
      setToken(token);
      setUser(user);

      // Save in localStorage
      localStorage.setItem("adminToken", token);
      localStorage.setItem("adminUser", JSON.stringify(user));

      return {
        success: true,
        user,
      };

    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Admin Login Failed",
      };
    }
  };

  const logoutUser = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
  }

  const value = {
    isopen,
    setIsprofile,
    setIsopen,
    isprofile,
    showModela,
    handelOpen,
    handleClick,
    drawerRef,
    showModel,
    handleClose,
    handleOpen,
    logoutUser,
    user,
    token,
    adminLogin,
    loading: false,
  }

  return (

    <contextData.Provider value={value}>
      {children}
    </contextData.Provider>
  )
}

export default DataContext;

export const useData = () => {
  const context = useContext(contextData);
  return context;
}