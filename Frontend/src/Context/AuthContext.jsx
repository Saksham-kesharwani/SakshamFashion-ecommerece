import React, { createContext, useState, useEffect, useContext } from 'react';
import Cookies from 'js-cookie';
import axiosClient from '../api/axiosClient';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check if user is logged in
    useEffect(() => {
        const verifyUser = async () => {
            const token = Cookies.get('token');
            if (token) {
                try {
                    const res = await axiosClient.get('/auth/user');
                    setUser(res.data);
                } catch (error) {
                    console.error("Token verification failed", error);
                    Cookies.remove('token');
                    setUser(null);
                }
            }
            setLoading(false);
        };

        verifyUser();
    }, []);

    const handleAuthentication = (userData, token) => {
        Cookies.set('token', token, {
            expires: 7,          // 7 days
            sameSite: 'Strict',  // CSRF protection
        });
        setUser(userData);
    };

    const logout = () => {
        Cookies.remove('token');
        toast.success("Logout Successfull");
        setUser(null);
    };

    const value = {
        user,
        setUser,
        loading,
        handleAuthentication,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};