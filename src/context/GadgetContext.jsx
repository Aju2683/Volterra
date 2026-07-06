import { createContext, useContext, useEffect, useReducer } from "react";

const GadgetContext = createContext();

const initialState = {
  cart: [],
  wishlist: [],
  theme: "dark",
  toast: null,
};

function gadgetReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existing = state.cart.find((item) => item.id === action.payload.id);

      if (existing) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
          toast: {
            type: "success",
            message: "Cart quantity updated",
          },
        };
      }

      return {
        ...state,
        cart: [{ ...action.payload, quantity: 1 }, ...state.cart],
        toast: {
          type: "success",
          message: "Added to cart",
        },
      };
    }

    case "TOGGLE_WISHLIST": {
      const exists = state.wishlist.find(
        (item) => item.id === action.payload.id
      );

      if (exists) {
        return {
          ...state,
          wishlist: state.wishlist.filter(
            (item) => item.id !== action.payload.id
          ),
          toast: {
            type: "error",
            message: "Removed from wishlist",
          },
        };
      }

      return {
        ...state,
        wishlist: [action.payload, ...state.wishlist],
        toast: {
          type: "success",
          message: "Added to wishlist",
        },
      };
    }

    case "TOGGLE_THEME":
      return {
        ...state,
        theme: state.theme === "dark" ? "light" : "dark",
      };

    case "SHOW_TOAST":
      return {
        ...state,
        toast: action.payload,
      };

    case "CLEAR_TOAST":
      return {
        ...state,
        toast: null,
      };

    default:
      return state;
  }
}

function loadSavedState() {
  const saved = localStorage.getItem("volterra-store");

  if (saved) {
    return JSON.parse(saved);
  }

  return initialState;
}

export function GadgetProvider({ children }) {
  const [state, dispatch] = useReducer(
    gadgetReducer,
    initialState,
    loadSavedState
  );

  useEffect(() => {
    localStorage.setItem("volterra-store", JSON.stringify(state));

    if (state.theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [state]);

  useEffect(() => {
    if (!state.toast) return;

    const timer = setTimeout(() => {
      dispatch({
        type: "CLEAR_TOAST",
      });
    }, 2500);

    return () => clearTimeout(timer);
  }, [state.toast]);

  function addToCart(product) {
    dispatch({
      type: "ADD_TO_CART",
      payload: product,
    });
  }

  function toggleWishlist(product) {
    dispatch({
      type: "TOGGLE_WISHLIST",
      payload: product,
    });
  }

  function toggleTheme() {
    dispatch({
      type: "TOGGLE_THEME",
    });
  }

  function notify(message, type = "success") {
    dispatch({
      type: "SHOW_TOAST",
      payload: {
        message,
        type,
      },
    });
  }

  return (
    <GadgetContext.Provider
      value={{
        cart: state.cart,
        wishlist: state.wishlist,
        theme: state.theme,
        toast: state.toast,
        addToCart,
        toggleWishlist,
        toggleTheme,
        notify,
      }}
    >
      {children}
    </GadgetContext.Provider>
  );
}

export function useGadget() {
  return useContext(GadgetContext);
}   