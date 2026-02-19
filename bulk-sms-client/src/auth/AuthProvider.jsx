//AuthProvider.jsx
import { createContext, useEffect, useState } from "react";
import {
  loginRequest,
  logoutRequest,
  getMeRequest,
} from "../services/auth.service";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔄 Auto load user when app starts
  useEffect(() => {
    const loadUser = async () => {
      try {
        const data = await getMeRequest();
        setUser(data.user);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  // 🔐 Login
  const login = async (credentials) => {
    const data = await loginRequest(credentials);
    setUser(data.user);
  };

  // 🚪 Logout
  const logout = async () => {
    await logoutRequest();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
