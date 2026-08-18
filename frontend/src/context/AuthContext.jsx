import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('okai_user');
    return saved ? JSON.parse(saved) : {
      id: 'demo-user-123',
      email: 'emin@okai.co',
      full_name: 'Emin Aliyev',
      plan_tier: 'premium' // 'standard' | 'premium'
    };
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [activeAuthTab, setActiveAuthTab] = useState('login'); // 'login' | 'register' | 'upgrade'

  useEffect(() => {
    localStorage.setItem('okai_user', JSON.stringify(user));
  }, [user]);

  const login = (email, password) => {
    setUser({
      id: `user-${Date.now()}`,
      email: email || 'user@okai.co',
      full_name: email ? email.split('@')[0] : 'Satıcı İstifadəçi',
      plan_tier: 'standard'
    });
    setAuthModalOpen(false);
  };

  const register = (email, password, fullName) => {
    setUser({
      id: `user-${Date.now()}`,
      email: email,
      full_name: fullName || 'Yeni Satıcı',
      plan_tier: 'standard'
    });
    setAuthModalOpen(false);
  };

  const upgradeToPremium = () => {
    setUser(prev => ({
      ...prev,
      plan_tier: 'premium'
    }));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('okai_user');
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      upgradeToPremium,
      logout,
      authModalOpen,
      setAuthModalOpen,
      activeAuthTab,
      setActiveAuthTab
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
