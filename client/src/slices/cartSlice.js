// src/slices/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = localStorage.getItem("cart")
  ? JSON.parse(localStorage.getItem("cart"))
  : { cartItems: [], itemsPrice: 0, shippingPrice: 0, taxPrice: 0, totalPrice: 0 };

const addDecimals = (num) => (Math.round(num * 100) / 100).toFixed(2);

const calculateTotals = (cartItems) => {
  const itemsPrice = addDecimals(
    cartItems.reduce((acc, item) => acc + item.price * item.qty, 0)
  );
  const shippingPrice = addDecimals(itemsPrice > 100 ? 0 : 10);
  const taxPrice = addDecimals((0.15 * itemsPrice).toFixed(2));
  const totalPrice = (
    Number(itemsPrice) +
    Number(shippingPrice) +
    Number(taxPrice)
  ).toFixed(2);

  return { itemsPrice, shippingPrice, taxPrice, totalPrice };
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existItem = state.cartItems.find((x) => x._id === item._id);

      if (existItem) {
        state.cartItems = state.cartItems.map((x) =>
          x._id === existItem._id ? item : x
        );
      } else {
        state.cartItems.push(item);
      }

      Object.assign(state, calculateTotals(state.cartItems));
      localStorage.setItem("cart", JSON.stringify(state));
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter((x) => x._id !== action.payload);
      Object.assign(state, calculateTotals(state.cartItems));
      localStorage.setItem("cart", JSON.stringify(state));
    },
    increaseQty: (state, action) => {
      const item = state.cartItems.find((x) => x._id === action.payload);
      if (item) item.qty += 1;
      Object.assign(state, calculateTotals(state.cartItems));
      localStorage.setItem("cart", JSON.stringify(state));
    },
    decreaseQty: (state, action) => {
      const item = state.cartItems.find((x) => x._id === action.payload);
      if (item && item.qty > 1) item.qty -= 1;
      Object.assign(state, calculateTotals(state.cartItems));
      localStorage.setItem("cart", JSON.stringify(state));
    },
    clearCart: (state) => {
      state.cartItems = [];
      Object.assign(state, calculateTotals([]));
      localStorage.removeItem("cart");
    },
  },
});

export const { addToCart, removeFromCart, increaseQty, decreaseQty, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
