import { createContext, ReactNode, useContext, useMemo, useState } from "react";

export type FoodItem = {
  id: string;
  name: string;
  price: number;
  image: string;
};

type CartContextType = {
  cartItems: FoodItem[];
  addToCart: (item: FoodItem) => void;
  removeFromCart: (id: string) => void;
  total: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<FoodItem[]>([]);

  function addToCart(item: FoodItem) {
    setCartItems((currentItems) => [...currentItems, item]);
  }

  function removeFromCart(id: string) {
    setCartItems((currentItems) => {
      const index = currentItems.findIndex((item) => item.id === id);
      if (index === -1) return currentItems;

      return currentItems.filter((_, itemIndex) => itemIndex !== index);
    });
  }

  const total = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price, 0),
    [cartItems]
  );

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, total }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
