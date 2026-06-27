import { useContext } from "react";
import { CartContext } from "./CartContextDef";

export function useCart() {
  return useContext(CartContext)!;
}
