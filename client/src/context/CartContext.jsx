import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('tiptop_cart')) || []; }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('tiptop_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.product_id === item.product_id && i.variant_id === item.variant_id && i.size === item.size);
      if (existing) {
        return prev.map(i => i.product_id === item.product_id && i.variant_id === item.variant_id && i.size === item.size
          ? { ...i, quantity: i.quantity + item.quantity } : i);
      }
      return [...prev, { ...item, cartId: `${item.product_id}-${item.variant_id}-${item.size}-${Date.now()}` }];
    });
  };

  const removeFromCart = (cartId) => setCart(prev => prev.filter(i => i.cartId !== cartId));
  const updateQuantity = (cartId, quantity) => {
    if (quantity <= 0) { removeFromCart(cartId); return; }
    setCart(prev => prev.map(i => i.cartId === cartId ? { ...i, quantity } : i));
  };
  const clearCart = () => setCart([]);
  const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
  const totalAmount = cart.reduce((s, i) => s + i.unit_price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalAmount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
