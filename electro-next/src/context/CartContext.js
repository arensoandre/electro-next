'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from './ToastContext';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [compare, setCompare] = useState([]);
  const router = useRouter();
  const { showToast } = useToast();

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('electro-cart');
    const savedWishlist = localStorage.getItem('electro-wishlist');
    const savedCompare = localStorage.getItem('electro-compare');
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    if (savedCompare) setCompare(JSON.parse(savedCompare));
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('electro-cart', JSON.stringify(cart));
  }, [cart]);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('electro-wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Save compare to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('electro-compare', JSON.stringify(compare));
  }, [compare]);

  const addToCart = (product, qty = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        showToast(`${product.name} atualizado no carrinho!`, 'success');
        return prevCart.map(item =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item
        );
      }
      showToast(`${product.name} adicionado ao carrinho!`, 'success');
      return [...prevCart, { ...product, qty }];
    });
  };

  const removeFromCart = (productId) => {
    const item = cart.find(item => item.id === productId);
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
    if (item) showToast(`${item.name} removido do carrinho`, 'info');
  };

  const updateQty = (productId, qty) => {
    if (qty < 1) return;
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, qty } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };
  
  const addToWishlist = (product) => {
      setWishlist(prev => {
          if (prev.find(item => item.id === product.id)) {
              showToast(`${product.name} já está na lista de desejos`, 'warning');
              return prev;
          }
          showToast(`${product.name} adicionado à lista de desejos!`, 'success');
          return [...prev, product];
      });
  };
  
  const removeFromWishlist = (productId) => {
      const item = wishlist.find(item => item.id === productId);
      setWishlist(prev => prev.filter(item => item.id !== productId));
      if (item) showToast(`${item.name} removido da lista de desejos`, 'info');
  };

  const addToCompare = (product) => {
    setCompare(prev => {
        if (prev.find(item => item.id === product.id)) {
            showToast(`${product.name} já está na comparação`, 'warning');
            return prev;
        }
        
        // Add new product
        const newCompare = [...prev, product];
        showToast(`${product.name} adicionado à comparação!`, 'success');
        
        // Limit logic (keep max 3 for this flow or maintain 4 as logic? user mentioned 3)
        // If > 4 remove first.
        if (newCompare.length > 4) {
             return [...newCompare.slice(1)];
        }
        
        // If exactly 3, redirect
        if (newCompare.length === 3) {
            router.push('/compare');
        }

        return newCompare;
    });
  };

  const removeFromCompare = (productId) => {
    setCompare(prev => prev.filter(item => item.id !== productId));
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.qty), 0);
  const cartCount = cart.reduce((count, item) => count + item.qty, 0);
  const wishlistCount = wishlist.length;
  const compareCount = compare.length;

  return (
    <CartContext.Provider value={{ 
        cart, 
        addToCart, 
        removeFromCart, 
        updateQty, 
        cartTotal, 
        cartCount,
        wishlist,
        addToWishlist,
        removeFromWishlist,
        wishlistCount,
        compare,
        addToCompare,
        removeFromCompare,
        compareCount,
        clearCart
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
