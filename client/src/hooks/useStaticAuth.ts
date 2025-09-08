import { useState, useEffect } from "react";

interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
}

export function useStaticAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check localStorage for authentication state
    const checkAuth = () => {
      try {
        const authData = localStorage.getItem("auth");
        if (authData) {
          const parsed = JSON.parse(authData);
          if (parsed.isAuthenticated && parsed.user) {
            setAuthState({
              isAuthenticated: true,
              user: parsed.user,
            });
          }
        }
      } catch (error) {
        console.error("Error parsing auth data:", error);
        localStorage.removeItem("auth");
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = (user: User) => {
    const authData = {
      isAuthenticated: true,
      user,
    };
    localStorage.setItem("auth", JSON.stringify(authData));
    setAuthState(authData);
  };

  const logout = () => {
    localStorage.removeItem("auth");
    setAuthState({
      isAuthenticated: false,
      user: null,
    });
  };

  return {
    ...authState,
    isLoading,
    login,
    logout,
  };
}