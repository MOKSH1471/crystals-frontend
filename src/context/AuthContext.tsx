import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User } from '../types';
import { tokenStore } from '../api/client';
import { refreshClient } from '../api/refreshClient';
import { getMe, updateMe } from '../api/user.api';
import { loginApi, registerApi, logoutApi } from '../api/auth.api';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (data: { email: string; password: string }) => Promise<void>;
  register: (data: { name: string; email: string; password: string; phone?: string }) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Bootstrap session from HttpOnly refresh cookie on application load
  const bootstrapAuth = useCallback(async () => {
    try {
      const { data: refreshRes } = await refreshClient.post('/auth/refresh');
      if (refreshRes?.data?.accessToken) {
        tokenStore.set(refreshRes.data.accessToken);
        const { data: meRes } = await getMe();
        setUser(meRes.data);
      }
    } catch {
      tokenStore.clear();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    bootstrapAuth();
  }, [bootstrapAuth]);

  const login = async (credentials: { email: string; password: string }) => {
    const { data } = await loginApi(credentials);
    tokenStore.set(data.data.accessToken);
    setUser(data.data.user);
  };

  const register = async (payload: { name: string; email: string; password: string; phone?: string }) => {
    const { data } = await registerApi(payload);
    tokenStore.set(data.data.accessToken);
    setUser(data.data.user);
  };

  const logout = async () => {
    try {
      await logoutApi();
    } finally {
      tokenStore.clear();
      setUser(null);
    }
  };

  const refreshProfile = async () => {
    try {
      const { data } = await getMe();
      setUser(data.data);
    } catch {
      // Ignored
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
