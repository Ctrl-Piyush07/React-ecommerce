import { createContext, useEffect, useReducer, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
export const ecommerceContext = createContext({
  cart: [],
  handleAddToCart: () => {},
  handleDelete: () => {},
  handleIncreaseQuantity: () => {},
  handleDecreaseQuantity: () => {},
});

const handleEcommerce = (currentCart, action) => {
  let newCart = currentCart;
  if (action.type === "ADD") {
    const existing = currentCart.find(
      (item) => item.id === action.payload.product.id,
    );
    if (existing) {
      newCart = currentCart.map((item) =>
        item.id === action.payload.product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    } else {
      newCart = [...currentCart, { ...action.payload.product, quantity: 1 }];
    }
  } else if (action.type === "DELETE") {
    newCart = currentCart.filter(
      (item) => item.id !== action.payload.productId,
    );
  } else if (action.type === "INCREASE") {
    newCart = currentCart.map((item) =>
      item.id === action.payload.productId
        ? { ...item, quantity: item.quantity + 1 }
        : item,
    );
  } else if (action.type === "DECREASE") {
    const existingItem = currentCart.find(
      (item) => item.id === action.payload.productId,
    );
    if (existingItem.quantity === 1) {
      newCart = currentCart.filter(
        (item) => item.id !== action.payload.productId,
      );
    } else {
      newCart = currentCart.map((item) =>
        item.id === action.payload.productId
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      );
    }
  } else if (action.type === "RESTORE") {
    newCart = [...currentCart, action.payload.item];
  }
  return newCart;
};

const EcommerceContextProvider = ({ children }) => {
  const [cart, dispatchActions] = useReducer(handleEcommerce, [], () => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [searchItem, setSearchItem] = useState("");

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const handleAddToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      toast.info("Quantity Updated");
    } else {
      toast.success("Product added to Cart✅");
    }
    dispatchActions({
      type: "ADD",
      payload: { product },
    });
  };

  const handleDelete = (productId) => {
    const ItemToDelete = cart.find((item) => item.id === productId);
    dispatchActions({
      type: "DELETE",
      payload: {
        productId,
      },
    });

    toast.warn(({ closeToast }) => {
      return (
        <div>
          Item Removed!
          <button
            onClick={() => {
              dispatchActions({
                type: "RESTORE",
                payload: {
                  item: ItemToDelete,
                },
              });
              closeToast();
            }}
            className="undoButton"
          >
            Undo
          </button>
        </div>
      );
      {
        autoClose: 3000;
      }
    });
  };

  const handleIncreaseQuantity = (productId) => {
    dispatchActions({
      type: "INCREASE",
      payload: {
        productId,
      },
    });
  };

  const handleDecreaseQuantity = (productId) => {
    const existingItem = cart.find((item) => item.id === productId);
    if (existingItem.quantity === 1) {
      toast.warn(({ closeToast }) => {
        return (
          <div>
            Item Removed!
            <button
              onClick={() => {
                dispatchActions({
                  type: "RESTORE",
                  payload: {
                    item: existingItem,
                  },
                });
                closeToast();
              }}
              className="undoButton"
            >
              Undo
            </button>
          </div>
        );
        {
          autoClose: 3000;
        }
      });
    }

    dispatchActions({
      type: "DECREASE",
      payload: {
        productId,
      },
    });
  };
  return (
    <ecommerceContext.Provider
      value={{
        cart,
        handleAddToCart,
        handleDelete,
        handleIncreaseQuantity,
        handleDecreaseQuantity,
        searchItem,
        setSearchItem,
      }}
    >
      {children}
    </ecommerceContext.Provider>
  );
};

export default EcommerceContextProvider;
