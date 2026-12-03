import { createContext, useContext, useEffect, useState } from "react";
import { USERS_URL } from "../constants";
import { axiosInstance } from "../hook/api/_base/axios-instance.api";
import {
  clearSession,
  getStoredUser,
  getToken,
  saveSession,
} from "../context/authStorage";
import { onSessionExpired } from "../context/sessionEvents";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadSession() {
      try {
        const [savedToken, savedUser] = await Promise.all([
          getToken(),
          getStoredUser(),
        ]);

        if (savedToken) {
          setToken(savedToken);
          setUser(savedUser);
        }
      } finally {
        setIsLoading(false);
      }
    }

    loadSession();
  }, []);

  useEffect(() => {
    const unsubscribe = onSessionExpired(() => {
      setToken(null);
      setUser(null);
    });

    return unsubscribe;
  }, []);

  async function authenticate(email, password) {
    const response = await axiosInstance.post(
      `${USERS_URL}/login`,
      { email, password },
      { showLoading: true }
    );

    const { token: jwtToken, userId, role } = response.data || {};

    if (jwtToken) {
      const userData = { id: userId, role };
      await saveSession({ token: jwtToken, user: userData });
      setToken(jwtToken);
      setUser(userData);
    }

    return response;
  }

  async function logout() {
    await clearSession();
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: Boolean(token),
        isLoading,
        authenticate,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider.");
  }
  return context;
}