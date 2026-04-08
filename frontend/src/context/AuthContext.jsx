import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('user');
        return saved ? JSON.parse(saved) : null;
    });
    const [loading, setLoading] = useState(false);

    const login = async (username, password) => {
        const { data } = await authAPI.login({ username, password });
        localStorage.setItem('tokens', JSON.stringify(data));

        // Fetch user profile
        const profile = await authAPI.getProfile();
        localStorage.setItem('user', JSON.stringify(profile.data));
        setUser(profile.data);
        return profile.data;
    };

    const register = async (userData) => {
        const { data } = await authAPI.register(userData);
        localStorage.setItem('tokens', JSON.stringify(data.tokens));
        localStorage.setItem('user', JSON.stringify(data.user));
        setUser(data.user);
        return data.user;
    };

    const logout = () => {
        localStorage.removeItem('tokens');
        localStorage.removeItem('user');
        setUser(null);
    };

    const refreshProfile = async () => {
        try {
            const { data } = await authAPI.getProfile();
            localStorage.setItem('user', JSON.stringify(data));
            setUser(data);
        } catch { }
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, refreshProfile, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
