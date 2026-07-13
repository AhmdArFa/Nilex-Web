"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { mockUsers, type MockUser } from "./mock-data";

type AuthContextValue = {
  user: MockUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);
const STORAGE_KEY = "nilex_mock_session";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ user: MockUser | null; isLoading: boolean }>({
    user: null,
    isLoading: true,
  });

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    let restoredUser: MockUser | null = null;
    if (raw) {
      try {
        restoredUser = JSON.parse(raw) as MockUser;
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time session restore from localStorage after mount; unavoidable for this pattern
    setState({ user: restoredUser, isLoading: false });
  }, []);

  const { user, isLoading } = state;

  async function login(email: string, password: string) {
    // Simulated network latency, mirroring the mobile app's mock repository pattern.
    await new Promise((r) => setTimeout(r, 500));
    const match = mockUsers.find((u) => u.email === email && u.password === password);
    if (!match) return { ok: false, error: "Incorrect email or password." };
    const publicUser: MockUser = { id: match.id, name: match.name, email: match.email, role: match.role };
    setState({ user: publicUser, isLoading: false });
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(publicUser));
    return { ok: true };
  }

  function logout() {
    setState({ user: null, isLoading: false });
    window.localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
