import { createContext, useContext, useEffect, useState } from "react";
import { decodeToken } from "../../modules/auth/services/auth.service";
import { jwtDecode } from "jwt-decode";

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
        console.log("Invalid token");
        localStorage.removeItem("token");
      }
    }

    setIsLoading(false);
  }, []);

  const login = (token) => {
    setUser(jwtDecode(token));
    setToken(token);
    localStorage.setItem("token", token);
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