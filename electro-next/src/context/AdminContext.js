'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';
import { products } from '@/data/products';

const AdminContext = createContext();

const ADMIN_EMAIL = 'admin@electro.com';
const ADMIN_PASSWORD = 'admin123';

export function AdminProvider({ children }) {
  const { user, login: authLogin, logout: authLogout } = useAuth();
  const { showToast } = useToast();
  const [adminProducts, setAdminProducts] = useState([]);
  const [adminOrders, setAdminOrders] = useState([]);
  const [adminUsers, setAdminUsers] = useState([]);
  const [adminCoupons, setAdminCoupons] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const savedProducts = localStorage.getItem('electro-admin-products');
    const savedOrders = localStorage.getItem('electro-admin-orders');
    const savedUsers = localStorage.getItem('electro-admin-users');
    const savedCoupons = localStorage.getItem('electro-admin-coupons');
    const savedAuth = localStorage.getItem('electro-admin-auth');
    
    if (savedProducts) setAdminProducts(JSON.parse(savedProducts));
    else setAdminProducts(products);
    
    if (savedOrders) setAdminOrders(JSON.parse(savedOrders));
    else loadOrdersFromAuth();
    
    if (savedUsers) setAdminUsers(JSON.parse(savedUsers));
    
    if (savedCoupons) setAdminCoupons(JSON.parse(savedCoupons));

    if (savedAuth) setIsAuthenticated(JSON.parse(savedAuth));
  }, []);

  useEffect(() => {
    localStorage.setItem('electro-admin-products', JSON.stringify(adminProducts));
  }, [adminProducts]);

  useEffect(() => {
    localStorage.setItem('electro-admin-orders', JSON.stringify(adminOrders));
  }, [adminOrders]);

  useEffect(() => {
    localStorage.setItem('electro-admin-users', JSON.stringify(adminUsers));
  }, [adminUsers]);

  useEffect(() => {
    localStorage.setItem('electro-admin-coupons', JSON.stringify(adminCoupons));
  }, [adminCoupons]);

  useEffect(() => {
    localStorage.setItem('electro-admin-auth', JSON.stringify(isAuthenticated));
  }, [isAuthenticated]);

  const loadOrdersFromAuth = () => {
    const savedOrders = localStorage.getItem('electro-orders');
    if (savedOrders) {
      setAdminOrders(JSON.parse(savedOrders));
    }
  };

  const login = (email, password) => {
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      showToast('Login administrativo realizado com sucesso!', 'success');
      return true;
    }
    showToast('Credenciais inválidas!', 'error');
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    showToast('Logout realizado!', 'info');
  };

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now(),
      rating: 0
    };
    setAdminProducts(prev => [...prev, newProduct]);
    showToast('Produto adicionado com sucesso!', 'success');
    return newProduct;
  };

  const updateProduct = (id, updates) => {
    setAdminProducts(prev =>
      prev.map(product =>
        product.id === id ? { ...product, ...updates } : product
      )
    );
    showToast('Produto atualizado com sucesso!', 'success');
  };

  const deleteProduct = (id) => {
    setAdminProducts(prev => prev.filter(product => product.id !== id));
    showToast('Produto removido com sucesso!', 'success');
  };

  const updateOrderStatus = (orderId, status) => {
    setAdminOrders(prev =>
      prev.map(order =>
        order.id === orderId ? { ...order, status } : order
      )
    );
    showToast(`Status do pedido atualizado para: ${status}`, 'success');
  };

  const addUser = (user) => {
    const newUser = {
      ...user,
      id: Date.now(),
      joinDate: new Date().toLocaleDateString('pt-BR'),
      status: 'active'
    };
    setAdminUsers(prev => [...prev, newUser]);
    showToast('Usuário adicionado com sucesso!', 'success');
  };

  const updateUserStatus = (userId, status) => {
    setAdminUsers(prev =>
      prev.map(u =>
        u.id === userId ? { ...u, status } : u
      )
    );
    showToast(`Status do usuário atualizado para: ${status}`, 'success');
  };

  const addCoupon = (coupon) => {
    const newCoupon = {
      ...coupon,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      usedCount: 0
    };
    setAdminCoupons(prev => [...prev, newCoupon]);
    showToast('Cupom criado com sucesso!', 'success');
    return newCoupon;
  };

  const updateCoupon = (id, updates) => {
    setAdminCoupons(prev =>
      prev.map(c =>
        c.id === id ? { ...c, ...updates } : c
      )
    );
    showToast('Cupom atualizado com sucesso!', 'success');
  };

  const deleteCoupon = (id) => {
    setAdminCoupons(prev => prev.filter(c => c.id !== id));
    showToast('Cupom excluído com sucesso!', 'success');
  };

  const stats = {
    totalProducts: adminProducts.length,
    totalOrders: adminOrders.length,
    totalUsers: adminUsers.length,
    totalCoupons: adminCoupons.length,
    totalRevenue: adminOrders.reduce((sum, order) => sum + (order.total || 0), 0),
    pendingOrders: adminOrders.filter(o => o.status === 'Pendente').length,
    completedOrders: adminOrders.filter(o => o.status === 'Concluído').length
  };

  return (
    <AdminContext.Provider value={{
      isAuthenticated,
      login,
      logout,
      adminProducts,
      addProduct,
      updateProduct,
      deleteProduct,
      adminOrders,
      updateOrderStatus,
      loadOrdersFromAuth,
      adminUsers,
      addUser,
      updateUserStatus,
      adminCoupons,
      addCoupon,
      updateCoupon,
      deleteCoupon,
      stats
    }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  return useContext(AdminContext);
}