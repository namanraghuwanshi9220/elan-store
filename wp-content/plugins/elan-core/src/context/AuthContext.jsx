import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const verifySessionToken = async () => {
            const token = localStorage.getItem('elan_auth_token');
            if (!token) {
                setLoading(false);
                return;
            }

            try {
                // Fetch details if token exists
                const response = await api.get('/auth/me');
                setUser(response.data.user);
            } catch (err) {
                console.error("Session restoration failed:", err);
                localStorage.removeItem('elan_auth_token');
            } finally {
                setLoading(false);
            }
        };

        verifySessionToken();
    }, []);

    const login = async (credentials) => {
        setLoading(true);
        try {
            const response = await api.post('/auth/login', credentials);
            const { token, user } = response.data;
            
            localStorage.setItem('elan_auth_token', token);
            setUser(user);
            return user;
        } catch (err) {
            throw err.response?.data || new Error("Authentication failed");
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        localStorage.removeItem('elan_auth_token');
        setUser(null);
        window.location.href = '/';
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be executed within an AuthProvider node');
    }
    return context;
};