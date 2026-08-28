/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (!isLoggedIn) {
      return null;
    }

    return {
      name: localStorage.getItem("userName"),
      role: localStorage.getItem("userRole"),
    };
  });

  const login = (userData) => {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userName", userData.name);
    localStorage.setItem("userRole", userData.role);

    setUser({
      name: userData.name,
      role: userData.role,
    });
  };

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");
    localStorage.removeItem("userRole");

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}