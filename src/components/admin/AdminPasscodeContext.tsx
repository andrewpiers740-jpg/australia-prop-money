'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface AdminAuthContextType {
  passcode: string;
  isAuthenticated: boolean;
  login: (code: string) => boolean;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const [passcode, setPasscode] = useState<string>('');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('apm_admin_passcode');
      if (saved) {
        setPasscode(saved);
        setIsAuthenticated(true);
      }
    } catch (e) {
      // ignore
    }
  }, []);

  const login = (code: string): boolean => {
    if (!code || !code.trim()) return false;
    const clean = code.trim();
    setPasscode(clean);
    setIsAuthenticated(true);
    try {
      localStorage.setItem('apm_admin_passcode', clean);
    } catch (e) {
      // ignore
    }
    return true;
  };

  const logout = () => {
    setPasscode('');
    setIsAuthenticated(false);
    try {
      localStorage.removeItem('apm_admin_passcode');
    } catch (e) {
      // ignore
    }
  };

  return (
    <AdminAuthContext.Provider value={{ passcode, isAuthenticated, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within AdminAuthProvider');
  }
  return context;
}
