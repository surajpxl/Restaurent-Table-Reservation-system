import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Clean object for localStorage (remove React properties)
  const cleanCartItem = (item) => ({
    _id: item._id,
    name: item.name,
    description: item.description,
    price: item.price,
    category: item.category,
    image: item.image,
    available: item.available,
    quantity: item.quantity || 1
  });

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        setCart(parsedCart.map(cleanCartItem));
      } catch (err) {
        console.error('Failed to parse cart from localStorage:', err);
        localStorage.removeItem('cart');
      }
    }
  }, []);

  useEffect(() => {
    if (cart.length > 0) {
      try {
        const cleanCart = cart.map(cleanCartItem);
        localStorage.setItem('cart', JSON.stringify(cleanCart));
      } catch (err) {
        console.error('Failed to save cart to localStorage:', err);
      }
    } else {
      localStorage.removeItem('cart');
    }
  }, [cart]);

  const addToCart = (menuItem, quantity = 1) => {
    // Clean menuItem - remove any DOM/event references
    const cleanItem = cleanCartItem({ ...menuItem, quantity });
    
    setCart(prev => {
      const existingItem = prev.find(item => item._id === cleanItem._id);
      if (existingItem) {
        return prev.map(item =>
          item._id === cleanItem._id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, cleanItem];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item._id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
    } else {
      setCart(prev =>
        prev.map(item => 
          item._id === id ? { ...item, quantity } : item
        )
      );
    }
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      totalItems,
      totalPrice
    }}>
      {children}
    </CartContext.Provider>
  );
};
