// src/context/authContext.tsx
"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { authService, User } from "../auth/authService";
import { verifyJWT } from "../src/lib/jwtUtils";

type AuthContextType = {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  // Učitavanje usera iz localStorage-a
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const payload = verifyJWT(token);
      if (payload) {
        setUser({ id: payload.id, email: payload.email, name: payload.name });
      } else {
        localStorage.removeItem("token");
      }
    }
  }, []);

  const login = async (email: string, password: string) => {
    const result = await authService.login(email, password);
    if (result.success) {
      localStorage.setItem("token", result.token);
      setUser(result.user);
      return true;
    }
    return false;
  };

  const signup = async (name: string, email: string, password: string) => {
    const result = await authService.signup(name, email, password);
    if (result.success) {
      localStorage.setItem("token", result.token);
      setUser(result.user);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook za korišćenje auth context-a
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth mora biti korišćen unutar AuthProvider-a");
  return ctx;
};
