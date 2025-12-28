'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // Load user and orders from localStorage on mount
    const storedUser = localStorage.getItem('electro_user');
    const storedOrders = localStorage.getItem('electro_orders');

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (storedOrders) {
      setOrders(JSON.parse(storedOrders));
    }
  }, []);

  const login = (userData) => {
    // Simulate login
    const userToSave = {
      ...userData,
      name: userData.firstName ? `${userData.firstName} ${userData.lastName}` : 'Usuário Teste'
    };
    setUser(userToSave);
    localStorage.setItem('electro_user', JSON.stringify(userToSave));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('electro_user');
  };

  const register = (userData) => {
    // Simulate register (same as login for now)
    login(userData);
  };

  const addOrder = (orderData) => {
    const newOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('pt-BR'),
      status: 'Processando',
      ...orderData
    };
    
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('electro_orders', JSON.stringify(updatedOrders));
    return newOrder;
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, orders, addOrder }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
