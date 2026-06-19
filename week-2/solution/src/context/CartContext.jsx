import { createContext, useContext, useState, useRef } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  function addToCart(product, size, qty = 1) {
    setCart((prev) => {
      const index = prev.findIndex(
        (item) => item.product.id === product.id && item.size === size
      );
      if (index >= 0) {
        const updated = [...prev];
        updated[index] = { ...updated[index], qty: updated[index].qty + qty };
        return updated;
      }
      return [...prev, { product, size, qty }];
    });
    showToast('Added to your bag');
  }

  function removeFromCart(index) {
    setCart((prev) => prev.filter((_, i) => i !== index));
  }

  function updateQuantity(index, newQty) {
    if (newQty < 1) return;
    setCart((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], qty: newQty };
      return updated;
    });
  }

  function clearCart() {
    setCart([]);
  }

  const cartCount = cart.reduce((total, item) => total + item.qty, 0);

  const subtotal = cart.reduce((total, item) => {
    const price = item.product.salePrice || item.product.price;
    return total + price * item.qty;
  }, 0);

  function showToast(message) {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  }

  const value = {
    cart, addToCart, removeFromCart, updateQuantity, clearCart,
    cartCount, subtotal, toast, showToast,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
