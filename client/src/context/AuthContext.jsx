import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import * as authService from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.getCurrentUser());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Keep auth state in sync across browser tabs.
    function onStorage(e) {
      if (e.key === 'afritours_session' || e.key === 'afritours_users') {
        setUser(authService.getCurrentUser());
      }
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const signup = useCallback(async (data) => {
    setLoading(true);
    try {
      return await authService.signup(data);
    } finally {
      setLoading(false);
    }
  }, []);

  const verifyEmail = useCallback(async (data) => {
    setLoading(true);
    try {
      return await authService.verifyEmail(data);
    } finally {
      setLoading(false);
    }
  }, []);

  const resendVerification = useCallback(async (email) => {
    setLoading(true);
    try {
      return await authService.resendVerification(email);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback(async (data) => {
    setLoading(true);
    try {
      const u = await authService.login(data);
      setUser(u);
      return u;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
  }, []);

  const requestPasswordReset = useCallback(async (email) => {
    setLoading(true);
    try {
      return await authService.requestPasswordReset(email);
    } finally {
      setLoading(false);
    }
  }, []);

  const resetPassword = useCallback(async (data) => {
    setLoading(true);
    try {
      return await authService.resetPassword(data);
    } finally {
      setLoading(false);
    }
  }, []);

  const value = {
    user,
    isAuthenticated: Boolean(user),
    loading,
    signup,
    verifyEmail,
    resendVerification,
    login,
    logout,
    requestPasswordReset,
    resetPassword
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
