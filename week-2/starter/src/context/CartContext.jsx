/**
 * CartContext — React Context for Cart State Management
 *
 * This is the most complex TODO in Week 2. You'll build:
 *  1. A Context (shared state container)
 *  2. A Provider component (wraps the app, provides the state)
 *  3. A custom hook (easy access to cart data from any component)
 *
 * LEARNING GOALS:
 *  - createContext for global state
 *  - Context Provider pattern
 *  - Sharing state across components without prop drilling
 *  - Complex state operations (add, remove, update)
 *  - Computed values (cartCount, subtotal)
 *
 * WHAT IS CONTEXT?
 *  Normally, you pass data between components using props (parent → child).
 *  But what if many components need the same data (like the cart)?
 *  Context lets you "broadcast" data to any component in the tree
 *  without passing props through every level.
 */

import { createContext, useContext, useState, useRef } from 'react';

// TODO (Step 1): Create the context
//   const CartContext = createContext();
//   This creates a "container" that components can subscribe to.

// TODO (Step 2): Create the CartProvider component
//   export function CartProvider({ children }) {
//
//     // Cart state — each item: { product, size, qty }
//     const [cart, setCart] = useState([]);
//
//     // Toast notification state
//     const [toast, setToast] = useState(null);
//     const toastTimer = useRef(null);
//
//     // === CART OPERATIONS ===
//
//     // Add item to cart (or increment if same product+size exists)
//     function addToCart(product, size, qty = 1) {
//       setCart((prev) => {
//         const index = prev.findIndex(
//           (item) => item.product.id === product.id && item.size === size
//         );
//         if (index >= 0) {
//           // Item exists — increment quantity
//           const updated = [...prev];
//           updated[index] = { ...updated[index], qty: updated[index].qty + qty };
//           return updated;
//         }
//         // New item — add to cart
//         return [...prev, { product, size, qty }];
//       });
//       showToast('Added to your bag');
//     }
//
//     // Remove item at index
//     function removeFromCart(index) {
//       setCart((prev) => prev.filter((_, i) => i !== index));
//     }
//
//     // Update quantity for item at index
//     function updateQuantity(index, newQty) {
//       if (newQty < 1) return;
//       setCart((prev) => {
//         const updated = [...prev];
//         updated[index] = { ...updated[index], qty: newQty };
//         return updated;
//       });
//     }
//
//     // Clear entire cart
//     function clearCart() {
//       setCart([]);
//     }
//
//     // === COMPUTED VALUES ===
//
//     // Total number of items
//     const cartCount = cart.reduce((total, item) => total + item.qty, 0);
//
//     // Total price
//     const subtotal = cart.reduce((total, item) => {
//       const price = item.product.salePrice || item.product.price;
//       return total + price * item.qty;
//     }, 0);
//
//     // === TOAST ===
//
//     function showToast(message) {
//       setToast(message);
//       if (toastTimer.current) clearTimeout(toastTimer.current);
//       toastTimer.current = setTimeout(() => setToast(null), 2200);
//     }
//
//     // === PROVIDE VALUES ===
//
//     const value = {
//       cart, addToCart, removeFromCart, updateQuantity, clearCart,
//       cartCount, subtotal, toast, showToast,
//     };
//
//     return (
//       <CartContext.Provider value={value}>
//         {children}
//       </CartContext.Provider>
//     );
//   }

// TODO (Step 3): Create and export the useCart hook
//   export function useCart() {
//     const context = useContext(CartContext);
//     if (!context) {
//       throw new Error('useCart must be used within a CartProvider');
//     }
//     return context;
//   }
//
//   WHY A CUSTOM HOOK?
//   Instead of writing `useContext(CartContext)` in every component,
//   we create `useCart()` as a shortcut. It also adds error checking.

// Placeholder exports so the app doesn't crash
const CartContext = createContext();

export function CartProvider({ children }) {
  console.warn('TODO: Implement CartProvider in context/CartContext.jsx');
  return (
    <CartContext.Provider value={{
      cart: [], addToCart: () => {}, removeFromCart: () => {},
      updateQuantity: () => {}, clearCart: () => {},
      cartCount: 0, subtotal: 0, toast: null, showToast: () => {},
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
