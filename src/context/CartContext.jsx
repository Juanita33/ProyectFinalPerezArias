import React, { createContext, useContext, useMemo, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem('cart_items');
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('cart_items', JSON.stringify(items));
  }, [items]);

  // Prenda individual
  const addItem = (product, qty = 1) => {
    setItems(prev => [
      ...prev,
      { id: crypto.randomUUID(), kind: 'product', product, qty }
    ]);
  };

  // Outfit completo
  const addOutfit = (outfit) => {
    setItems(prev => [
      ...prev,
      { id: crypto.randomUUID(), kind: 'outfit', outfit }
    ]);
  };

  const removeItem = (id) => setItems(prev => prev.filter(it => it.id !== id));
  const clear = () => setItems([]);

  const lineTotal = (it) => {
    if (it.kind === 'product') return (it.product?.price || 0) * (it.qty || 1);
    if (it.kind === 'outfit')  return it.outfit?.total || 0;
    return 0;
  };

  const total = useMemo(() => items.reduce((acc, it) => acc + lineTotal(it), 0), [items]);
  const count = items.length;

  const value = { items, addItem, addOutfit, removeItem, clear, total, count, lineTotal };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
