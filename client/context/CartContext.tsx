import React, { createContext, useContext, useState, ReactNode } from 'react';

interface CartItem {
  id: string;
  name: string;
  price: string;
  image: string;
}

interface CartContextType {
  cartItem: CartItem | null;
  addToCart: (item: CartItem) => boolean;
  removeFromCart: () => void;
  cartCount: number;
  showWarning: boolean;
  hideWarning: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cartItem, setCartItem] = useState<CartItem | null>(null);
  const [showWarning, setShowWarning] = useState(false);

  const addToCart = (item: CartItem): boolean => {
    if (cartItem && cartItem.id !== item.id) {
      setShowWarning(true);
      return false;
    }
    setCartItem(item);
    return true;
  };

  const removeFromCart = () => {
    setCartItem(null);
  };

  const hideWarning = () => {
    setShowWarning(false);
  };

  const cartCount = cartItem ? 1 : 0;

  return (
    <CartContext.Provider value={{
      cartItem,
      addToCart,
      removeFromCart,
      cartCount,
      showWarning,
      hideWarning
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
