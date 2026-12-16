import { useEffect, useReducer } from "react";
import { mealsById } from "../components/Meals/menu";
import CartContext from "./cart-context";

const storageKey = "highbee-cart-v1";

function loadCart() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(storageKey));
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};

    return Object.fromEntries(
      Object.entries(saved).filter(([id, amount]) => (
        mealsById.has(id) && Number.isSafeInteger(amount) && amount > 0
      ))
    );
  } catch {
    return {};
  }
}

function cartReducer(quantities, action) {
  switch (action.type) {
    case "add": {
      const amount = (quantities[action.id] || 0) + action.amount;
      return { ...quantities, [action.id]: amount };
    }
    case "remove": {
      const amount = quantities[action.id];
      if (!amount) return quantities;
      if (amount > 1) return { ...quantities, [action.id]: amount - 1 };

      const nextQuantities = { ...quantities };
      delete nextQuantities[action.id];
      return nextQuantities;
    }
    case "clear":
      return {};
    default:
      return quantities;
  }
}

export default function CartContextProvider({ children }) {
  const [quantities, dispatch] = useReducer(cartReducer, undefined, loadCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(quantities));
    } catch {
      // The cart still works in memory when browser storage is unavailable.
    }
  }, [quantities]);

  const items = Object.entries(quantities).map(([id, amount]) => ({ ...mealsById.get(id), amount }));
  const cart = {
    items,
    itemCount: items.reduce((count, item) => count + item.amount, 0),
    totalCents: items.reduce((total, item) => total + item.priceCents * item.amount, 0),
    addItem(id, amount = 1) {
      dispatch({ type: "add", id, amount });
    },
    removeItem(id) {
      dispatch({ type: "remove", id });
    },
    clearCart() {
      dispatch({ type: "clear" });
    },
  };

  return <CartContext.Provider value={cart}>{children}</CartContext.Provider>;
}

