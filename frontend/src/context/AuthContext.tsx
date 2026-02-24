import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { loginStudent, signupStudent } from "@/lib/api";

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: { name: string; email: string } | null;
  token: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem("lms_token");
    const storedUser = localStorage.getItem("lms_user");

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }

    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const result = await loginStudent(email, password);
      setIsAuthenticated(true);
      setUser(result.user);
      setToken(result.token);
      localStorage.setItem("lms_token", result.token);
      localStorage.setItem("lms_user", JSON.stringify(result.user));
      return true;
    } catch {
      return false;
    }
  };

  const signup = async (name: string, email: string, password: string) => {
    try {
      const result = await signupStudent(name, email, password);
      setIsAuthenticated(true);
      setUser(result.user);
      setToken(result.token);
      localStorage.setItem("lms_token", result.token);
      localStorage.setItem("lms_user", JSON.stringify(result.user));
      return true;
    } catch {
      return false;
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setToken(null);
    localStorage.removeItem("lms_token");
    localStorage.removeItem("lms_user");
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, user, token, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
