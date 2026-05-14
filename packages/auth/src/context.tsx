'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import type { User, AuthSession, Permission, AppModule } from '@repo/types';
import {
  hasPermission, canAccessModule,
  hasAnyPermission, hasAllPermissions,
} from './rbac';

interface AuthContextValue {
  session: AuthSession | null;
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  can: (permission: Permission) => boolean;
  canAny: (permissions: Permission[]) => boolean;
  canAll: (permissions: Permission[]) => boolean;
  canAccess: (module: AppModule) => boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) throw new Error('Giriş başarısız');
      const newSession: AuthSession = await res.json();
      setSession(newSession);
      document.cookie = `auth-token=${newSession.accessToken}; path=/; secure; samesite=strict`;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setIsLoading(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      setSession(null);
      document.cookie = 'auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT';
      setIsLoading(false);
    }
  }, []);

  const user = session?.user ?? null;

  return (
    <AuthContext.Provider value={{
      session,
      user,
      isLoading,
      isAuthenticated: !!session,
      login,
      logout,
      can: (p: Permission) => user ? hasPermission(user, p) : false,
      canAny: (p: Permission[]) => user ? hasAnyPermission(user, p) : false,
      canAll: (p: Permission[]) => user ? hasAllPermissions(user, p) : false,
      canAccess: (m: AppModule) => user ? canAccessModule(user, m) : false,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>');
  return ctx;
}

export function usePermission(permission: Permission): boolean {
  return useAuth().can(permission);
}

export function useModuleAccess(module: AppModule): boolean {
  return useAuth().canAccess(module);
}