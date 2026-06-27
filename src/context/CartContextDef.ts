import { createContext } from "react";
import { getProductById } from "../data/products";

export type CartItem = { id: number; quantity: number };

export type CartContextType = {
  cartItems: CartItem[];
  addToCart: (productId: number) => void;
  getCartItemsWithProducts: () => (CartItem & { product: ReturnType<typeof getProductById> })[];
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  getCartTotal: () => number;
  clearCart: () => void;
};

export const CartContext = createContext<CartContextType | null>(null);
