import React, { useState, useEffect, useCallback } from "react";
import { useLocation } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import UserContext from "./contexts/UserContext";
import CartContext from "./contexts/CartContext";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import { getJwt, getUser } from "./services/userServices";

import Routing from "./components/Routing/Routing";
import {
  addToCartAPI,
  decreaseProductAPI,
  getCartAPI,
  increaseProductAPI,
  removeFromCartAPI,
} from "./services/cartServices";
import setAuthToken from "./Utils/setAuthToken";
import "react-toastify/dist/ReactToastify.css";
import { get } from "react-hook-form";
import useData from "./Hooks/useData";

setAuthToken(getJwt());

const App = () => {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);

  const location = useLocation();
  useEffect(() => {
    try {
      const jwtUser = getUser();
      if (Date.now() >= jwtUser.exp * 1000) {
        localStorage.removeItem("token");
        setUser(null);
      } else {
        setUser(jwtUser);
      }
    } catch (error) {
      setUser(null);
    }
  }, []);
  const addToCart = useCallback(
    (product, quantity) => {
      const updatedCart = [...cart];
      const productIndex = updatedCart.findIndex(
        (item) => item.product._id === product._id,
      );
      if (productIndex === -1) {
        updatedCart.push({ product: product, quantity: quantity });
      } else {
        updatedCart[productIndex].quantity =
          (updatedCart[productIndex].quantity || 0) + quantity;
      }
      setCart(updatedCart);
      addToCartAPI(product._id, quantity)
        .then((res) => {
          toast.success("Product Added Successfully!");
        })
        .catch((err) => {
          toast.error("Failed to Add Product!");
          setCart(cart);
        });
    },
    [cart],
  );
  const removeFromCart = useCallback(
    (id) => {
      const oldCart = [...cart];
      const newCart = cart.filter((item) => item.product._id !== id);
      setCart(newCart);
      removeFromCartAPI(id).catch((err) => {
        toast.error("Failed to Remove Product!");
        setCart(oldCart);
      });
    },
    [cart],
  );
  const updateCart = useCallback(
    (type, id) => {
      const oldCart = [...cart];
      const updatedCart = [...cart];
      const productIndex = updatedCart.findIndex(
        (item) => item.product._id === id,
      );

      if (type === "increase") {
        updatedCart[productIndex].quantity += 1;
        setCart(updatedCart);

        increaseProductAPI(id).catch((err) => {
          toast.error("Failed to Update Cart!");
          setCart(oldCart);
        });
      }
      if (type === "decrease") {
        updatedCart[productIndex].quantity -= 1;
        setCart(updatedCart);

        decreaseProductAPI(id).catch((err) => {
          toast.error("Failed to Update Cart!");
          setCart(oldCart);
        });
      }
    },
    [cart],
  );
  const getCart = useCallback(() => {
    getCartAPI()
      .then((res) => {
        setCart(res.data);
      })
      .catch((err) => {
        toast.error("Failed to Fetch Cart!");
      });
  }, [user]);
  useEffect(() => {
    if (user) {
      getCart();
    }
  }, [user]);
  return (
    <UserContext.Provider value={user}>
      <CartContext.Provider
        value={{ cart, addToCart, removeFromCart, updateCart, setCart }}
      >
        <div className="App">
          {location.pathname !== "/login" &&
            location.pathname !== "/signup" && <Navbar />}
          <main>
            <ToastContainer position="bottom-right" />
            <Routing />
          </main>
        </div>
      </CartContext.Provider>
    </UserContext.Provider>
  );
};

export default App;
