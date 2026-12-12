import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { createContext } from 'react'
import axios from "axios"
import { useContext } from 'react';
import { API } from '../utils/api'

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState();
    const [token, setToken] = useState(localStorage.getItem("token") || null);
    const [loading, setLoading] = useState(true);
    const [showPassword, setShowPassword] = useState(true);

    useEffect(() => {
        const storUser = localStorage.getItem("user");
        if (storUser && token) {
            setUser(JSON.parse(storUser));
        }
        setLoading(false);
    }, [token]);


    //login function
    const login = async (email, password) => {
        try {
            const res = await API.post(`${API}/api/user/login`, { email, password });
            const { token, user } = res.data.data;
            
            if (user?.role !== "user") {
                return {
                    success: false,
                    message: "Only user can login here",
                };
            }

            setToken(token);
            setUser(user);
            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));

            return { success: true };

        } catch (error) {
            return {
                success: false,
                
                message: error.response?.data?.message || "Login Failed"
            }
            console.log(error.response?.data?.message);
            
        }
    }

    //register function (auto-login)
    const register = async (form) => {
        try {
            const res = await axios.post(`${API}/api/user/register`, form);
            const { token, user } = res.data.data;

            setToken(token);
            setUser(user);
            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));

            return { success: true };

        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || "Register Failed"
            }
        }
    }

    //logout function
    const logout = () => {
        setToken(null);
        setUser(null);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
    }

    const isAdmin = user?.role === "admin";


    return (
        <AuthContext.Provider value={{ user, setUser, token, login, register, logout, isAdmin, loading, showPassword, setShowPassword }}>
            {!loading && children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext);
