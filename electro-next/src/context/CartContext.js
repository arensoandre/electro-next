'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from './ToastContext';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [compare, setCompare] = useState([]);
  const [coupon, setCoupon] = useState(null);
  const [discount, setDiscount] = useState(0);
  const router = useRouter();
  const { showToast } = useToast();
  const { user, orders } = useAuth();

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('electro-cart');
    const savedWishlist = localStorage.getItem('electro-wishlist');
    const savedCompare = localStorage.getItem('electro-compare');
    const savedCoupon = localStorage.getItem('electro-cart-coupon');
    
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    if (savedCompare) setCompare(JSON.parse(savedCompare));
    if (savedCoupon) {
      const parsedCoupon = JSON.parse(savedCoupon);
      // Re-validate coupon on load could be good, but for now just load it
      setCoupon(parsedCoupon);
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('electro-cart', JSON.stringify(cart));
  }, [cart]);

  // Save coupon to localStorage
  useEffect(() => {
    if (coupon) {
      localStorage.setItem('electro-cart-coupon', JSON.stringify(coupon));
    } else {
      localStorage.removeItem('electro-cart-coupon');
    }
  }, [coupon]);

  // Recalculate discount whenever cart or coupon changes
  useEffect(() => {
    if (!coupon) {
      setDiscount(0);
      return;
    }

    const subTotal = cart.reduce((total, item) => total + (item.price * item.qty), 0);
    
    // Validate minimum purchase
    if (coupon.minPurchase && subTotal < parseFloat(coupon.minPurchase)) {
      setCoupon(null);
      setDiscount(0);
      showToast(`Cupom removido: Valor mínimo de R$ ${coupon.minPurchase} não atingido`, 'warning');
      return;
    }

    let discountValue = 0;
    if (coupon.type === 'percentage') {
      discountValue = subTotal * (parseFloat(coupon.value) / 100);
    } else {
      discountValue = parseFloat(coupon.value);
    }

    // Ensure discount doesn't exceed total
    if (discountValue > subTotal) discountValue = subTotal;
    
    setDiscount(discountValue);

  }, [cart, coupon, showToast]);


  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('electro-wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Save compare to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('electro-compare', JSON.stringify(compare));
  }, [compare]);

  const applyCoupon = (code) => {
    if (!code) {
      showToast('Digite um código de cupom', 'error');
      return false;
    }

    const savedCoupons = localStorage.getItem('electro-admin-coupons');
    const coupons = savedCoupons ? JSON.parse(savedCoupons) : [];
    
    const foundCoupon = coupons.find(c => c.code === code && c.status === 'active');
    
    if (!foundCoupon) {
      showToast('Cupom inválido ou expirado', 'error');
      return false;
    }

    // Check expiry date
    if (foundCoupon.expiryDate && new Date(foundCoupon.expiryDate) < new Date()) {
      showToast('Este cupom expirou', 'error');
      return false;
    }

    // Check usage limit (global)
    if (foundCoupon.usageLimit && foundCoupon.usedCount >= foundCoupon.usageLimit) {
      showToast('Este cupom atingiu o limite de uso', 'error');
      return false;
    }

    // Check one per user
    if (foundCoupon.onePerUser) {
      if (!user) {
        showToast('Faça login para usar este cupom', 'warning');
        return false;
      }
      // Check if user has used this coupon in previous orders
      const userUsed = orders.some(order => order.couponCode === code);
      if (userUsed) {
        showToast('Você já utilizou este cupom', 'error');
        return false;
      }
    }

    // Check minimum purchase
    const subTotal = cart.reduce((total, item) => total + (item.price * item.qty), 0);
    if (foundCoupon.minPurchase && subTotal < parseFloat(foundCoupon.minPurchase)) {
      showToast(`Valor mínimo para este cupom: R$ ${foundCoupon.minPurchase}`, 'error');
      return false;
    }

    setCoupon(foundCoupon);
    showToast('Cupom aplicado com sucesso!', 'success');
    return true;
  };

  const removeCoupon = () => {
    setCoupon(null);
    setDiscount(0);
    showToast('Cupom removido', 'info');
  };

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
    setCoupon(null);
    setDiscount(0);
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
  const total = cartTotal - discount;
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
        total,
        discount,
        coupon,
        applyCoupon,
        removeCoupon,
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
