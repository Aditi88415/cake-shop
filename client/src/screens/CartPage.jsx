// src/screens/CartPage.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart,
} from "../slices/cartSlice";

const CartPage = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  const { cartItems, itemsPrice, shippingPrice, taxPrice, totalPrice } = cart;

  return (
    <div>
      <h1>Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <p>
          Your cart is empty. <Link to="/">Go Back</Link>
        </p>
      ) : (
        <>
          <ul>
            {cartItems.map((item) => (
              <li key={item._id}>
                <Link to={`/product/${item._id}`}>{item.name}</Link> - ${item.price} x {item.qty}
                <button onClick={() => decreaseQty(item._id)}>-</button>
                <button onClick={() => increaseQty(item._id)}>+</button>
                <button onClick={() => dispatch(removeFromCart(item._id))}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <h3>Items: ${itemsPrice}</h3>
          <h3>Shipping: ${shippingPrice}</h3>
          <h3>Tax: ${taxPrice}</h3>
          <h2>Total: ${totalPrice}</h2>

          <button onClick={() => dispatch(clearCart())}>Clear Cart</button>
          <button onClick={() => alert("Proceed to checkout!")}>Checkout</button>
        </>
      )}
    </div>
  );
};

export default CartPage;
