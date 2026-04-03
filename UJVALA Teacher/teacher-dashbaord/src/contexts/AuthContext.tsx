"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface Teacher {
  id: string;
  name: string;
  employeeId: string;
  department: string;
  role: string;
}

interface AuthContextType {
  teacher: Teacher | null;
  token: string | null;
  isLoading: boolean;
  login: (employeeId: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  teacher: null,
  token: null,
  isLoading: true,
  login: async () => ({ success: false }),
  logout: () => {}
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [teacher, setTeacher] = useState<Teacher | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

  useEffect(() => {
    // Restore session from localStorage
    const storedToken = localStorage.getItem("teacher_token");
    const storedTeacher = localStorage.getItem("teacher_data");
    if (storedToken && storedTeacher) {
      setToken(storedToken);
      setTeacher(JSON.parse(storedTeacher));
    }
    setIsLoading(false);
  }, []);

  const login = async (employeeId: string, password: string) => {
    try {
      const res = await fetch(`${API}/teacher/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ employeeId, password })
      });
      if (!res.headers.get("content-type")?.includes("application/json")) {
        return { success: false, error: "Backend returned HTML instead of JSON. Ensure backend is running on port 3000." };
      }
      const data = await res.json();

      if (data.success) {
        setToken(data.token);
        setTeacher(data.teacher);
        localStorage.setItem("teacher_token", data.token);
        localStorage.setItem("teacher_data", JSON.stringify(data.teacher));
        return { success: true };
      } else {
        return { success: false, error: data.error || "Invalid credentials" };
      }
    } catch {
      return { success: false, error: "Cannot connect to server. Ensure the backend is running." };
    }
  };

  const logout = () => {
    setToken(null);
    setTeacher(null);
    localStorage.removeItem("teacher_token");
    localStorage.removeItem("teacher_data");
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider value={{ teacher, token, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
