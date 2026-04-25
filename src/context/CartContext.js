import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useEffect, useReducer } from "react";

export const CartContext = createContext();

const initialState = {
  items: [],
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const existing = state.items.find((i) => i.id === action.payload.id);

      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i,
          ),
        };
      }

      return {
        ...state,
        items: [...state.items, { ...action.payload, qty: 1 }],
      };
    }

    case "INCREASE_QTY": {
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload ? { ...i, qty: i.qty + 1 } : i,
        ),
      };
    }

    case "DECREASE_QTY": {
      return {
        ...state,
        items: state.items
          .map((i) => (i.id === action.payload ? { ...i, qty: i.qty - 1 } : i))
          .filter((i) => i.qty > 0), // remove if qty = 0
      };
    }

    case "REMOVE": {
      return {
        ...state,
        items: state.items.filter((i) => i.id !== action.payload),
      };
    }

    case "SET": {
      return action.payload;
    }

    case "CLEAR": {
      return initialState;
    }

    default:
      return state;
  }
}

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  //  Load cart from storage
  useEffect(() => {
    const loadCart = async () => {
      const data = await AsyncStorage.getItem("cart");
      if (data) {
        dispatch({ type: "SET", payload: JSON.parse(data) });
      }
    };
    loadCart();
  }, []);

  // 🔹 Save cart
  useEffect(() => {
    AsyncStorage.setItem("cart", JSON.stringify(state));
  }, [state]);

  // 🔹 Actions
  const addToCart = (product) => dispatch({ type: "ADD", payload: product });

  const removeFromCart = (id) => dispatch({ type: "REMOVE", payload: id });

  const increaseQty = (id) => dispatch({ type: "INCREASE_QTY", payload: id });

  const decreaseQty = (id) => dispatch({ type: "DECREASE_QTY", payload: id });
  const clearCart = () => dispatch({ type: "CLEAR" });
  const getCartTotal = () =>
    state.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const getCartItemsCount = () =>
    state.items.reduce((count, item) => count + item.qty, 0);
  return (
    <CartContext.Provider
      value={{
        items: state.items,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
        getCartTotal,
        getCartItemsCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
