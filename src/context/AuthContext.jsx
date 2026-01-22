import React, { createContext, useContext, useState, useEffect } from "react";
import {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
} from "../services/supabaseClient";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Verificar usuário ao carregar
  useEffect(() => {
    const checkUser = async () => {
      try {
        setLoading(true);
        
        // Se Supabase não está configurado, usar mock
        if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
          setUser(null);
          setIsAuthenticated(false);
          setLoading(false);
          return;
        }

        const { user: currentUser, error: fetchError } = await getCurrentUser();

        if (fetchError) {
          console.error("Erro ao buscar usuário:", fetchError);
          setUser(null);
          setIsAuthenticated(false);
        } else if (currentUser) {
          setUser(currentUser);
          setIsAuthenticated(true);
        } else {
          setUser(null);
          setIsAuthenticated(false);
        }
      } catch (err) {
        console.error("Erro na verificação de usuário:", err);
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    checkUser();
  }, []);

  // Registrar novo usuário
  const signup = async (name, email, password) => {
    try {
      setError(null);
      setLoading(true);

      // Se Supabase não está configurado, usar modo demo
      const isSupabaseReady = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY;
      
      if (!isSupabaseReady) {
        // Modo demo: salvar usuário localmente
        const demoUser = {
          id: Math.random().toString(36).substr(2, 9),
          email,
          profile: {
            name,
            role: 'user',
            created_at: new Date(),
          },
        };
        
        setUser(demoUser);
        setIsAuthenticated(true);
        localStorage.setItem('skinglow_demo_user', JSON.stringify(demoUser));
        return { success: true, data: { user: demoUser } };
      }

      const { data, error: signupError } = await registerUser(
        email,
        password,
        name
      );

      if (signupError) {
        setError(signupError);
        return { success: false, error: signupError };
      }

      // Não fazer login automático - usuário deve confirmar email
      return { success: true, data };
    } catch (err) {
      const errorMessage = err.message || "Erro ao registrar usuário";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Login
  const login = async (email, password) => {
    try {
      setError(null);
      setLoading(true);

      // Se Supabase não está configurado, usar modo demo
      const isSupabaseReady = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY;
      
      if (!isSupabaseReady) {
        // Modo demo: verificar se usuário está salvo localmente
        const savedUser = localStorage.getItem('skinglow_demo_user');
        if (savedUser) {
          const demoUser = JSON.parse(savedUser);
          if (demoUser.email === email) {
            setUser(demoUser);
            setIsAuthenticated(true);
            return { success: true, user: demoUser };
          }
        }
        
        // Se não está salvo, criar novo usuário demo
        const demoUser = {
          id: Math.random().toString(36).substr(2, 9),
          email,
          profile: {
            name: email.split('@')[0],
            role: 'user',
            created_at: new Date(),
          },
        };
        
        setUser(demoUser);
        setIsAuthenticated(true);
        localStorage.setItem('skinglow_demo_user', JSON.stringify(demoUser));
        return { success: true, user: demoUser };
      }

      const { data, error: loginError } = await loginUser(email, password);

      if (loginError) {
        setError(loginError);
        return { success: false, error: loginError };
      }

      if (data.user) {
        const { user: fullUser, error: fetchError } = await getCurrentUser();
        console.log("🔐 Login - fullUser:", fullUser);
        console.log("🔐 Login - fetchError:", fetchError);
        if (!fetchError && fullUser) {
          console.log("🔐 Login - Setting user with profile:", fullUser.profile);
          setUser(fullUser);
          setIsAuthenticated(true);
          return { success: true, user: fullUser };
        }
      }

      return { success: false, error: "Erro ao fazer login" };
    } catch (err) {
      const errorMessage = err.message || "Erro ao fazer login";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = async () => {
    try {
      setError(null);
      setLoading(true);

      // Limpar localStorage se estiver usando modo demo
      localStorage.removeItem('skinglow_demo_user');

      const { error: logoutError } = await logoutUser();

      if (logoutError) {
        setError(logoutError);
        return { success: false, error: logoutError };
      }

      setUser(null);
      setIsAuthenticated(false);
      return { success: true };
    } catch (err) {
      const errorMessage = err.message || "Erro ao fazer logout";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Verificar se é admin
  const isAdmin = () => {
    return user?.profile?.role === "admin";
  };

  // Obter token de autenticação
  const getToken = () => {
    return user?.session?.access_token || null;
  };

  const value = {
    user,
    loading,
    error,
    isAuthenticated,
    signup,
    login,
    logout,
    isAdmin,
    getToken,
    setError,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de AuthProvider");
  }
  return context;
};
