'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useSession, signIn, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const router = useRouter();

  const { data: session } = useSession();

  useEffect(() => {
    if (session?.user) {
      setUser(session.user);
    } else {
      setUser(null);
    }
  }, [session]);

  useEffect(() => {
    // Load orders from localStorage on mount
    const storedOrders = localStorage.getItem('electro_orders');

    if (storedOrders) {
      setOrders(JSON.parse(storedOrders));
    }
  }, []);

  const login = async (userData) => {
    if (userData.email && userData.password) {
      try {
        const result = await signIn('credentials', {
          email: userData.email,
          password: userData.password,
          redirect: false,
        });

        if (result?.error) {
          alert('Falha no login: ' + result.error);
        } else {
          // Login bem-sucedido
          router.push('/my-account');
        }
      } catch (error) {
        console.error('Erro no login:', error);
        alert('Ocorreu um erro ao tentar fazer login.');
      }
    }
  };

  const logout = async () => {
    await signOut({ redirect: false });
    setUser(null);
    router.push('/login');
  };

  const register = async (userData) => {
    // 1. Tentar criar usuário no Supabase (se configurado)
    try {
      if (userData.email && userData.password) {
        const { data, error } = await supabase
          .from('users')
          .insert([
            { 
              email: userData.email, 
              password: userData.password, // Nota: Em produção, faça hash da senha antes!
              name: `${userData.firstName} ${userData.lastName}`,
              created_at: new Date()
            }
          ]);
          
        if (error) {
          console.warn('Erro ao criar usuário no Supabase (pode ser tabela inexistente ou email duplicado):', error.message);
          // Não paramos aqui para permitir o fluxo de "mock" funcionar se o banco não estiver pronto
        }
      }
    } catch (err) {
      console.warn('Erro na conexão com Supabase:', err);
    }

    // 2. Fazer login automático após registro
    await login(userData);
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
