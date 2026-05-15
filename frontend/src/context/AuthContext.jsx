import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { login as loginApi, signup as signupApi } from "../services/authService";
import { disconnectSocket, initSocket } from "../socket/socket";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      initSocket(token);
    }
    return () => disconnectSocket();
  }, [token]);

  const login = async (payload) => {
    setLoading(true);
    try {
      const response = await loginApi(payload);
      const jwt =
        response?.data?.token ||
        response?.token ||
        response?.data?.accessToken ||
        response?.accessToken;
      const profile = response?.data?.user || response?.user || null;

      if (!jwt) {
        throw new Error("Login succeeded but token is missing in API response");
      }

      localStorage.setItem("token", jwt);
      setToken(jwt);
      setUser(profile);
      return response;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (payload) => {
    setLoading(true);
    try {
      return await signupApi(payload);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    disconnectSocket();
  };

  const value = useMemo(
    () => ({ user, token, loading, isAuthenticated: Boolean(token), login, signup, logout }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
