import { createContext, useEffect, useState } from "react";
import { decodeToken } from "../../modules/auth/services/auth.service";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {

    const storedToken = localStorage.getItem("token");

    if (storedToken) {

      try {

        const decodedUser = decodeToken(storedToken);
        setToken(storedToken);
        setUser(decodedUser);

      } catch (error) {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
      }
    }

    setIsLoading(false);

  }, []);

  const login = (newToken) => {

    const decodedUser = decodeToken(newToken);

    setToken(newToken);
    setUser(decodedUser);

    console.log('here');
    

    localStorage.setItem("token", newToken);
  };

  const logout = () => {

    setToken(null);
    setUser(null);

    localStorage.removeItem("token");
  };

  const hasRole = (role) => {
    return user?.role === role;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};