import React from "react";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();

  if (cart.length === 0) {
    return <h4>Your cart is empty.</h4>;
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h3>Your Cart</h3>
      <ul className="list-group mb-3">
        {cart.map((item, index) => (
          <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
            {item.title} - ${item.price}
            <button className="btn btn-sm btn-danger" onClick={() => removeFromCart(index)}>Remove</button>
          </li>
        ))}
      </ul>
      <h4>Total: ${total.toFixed(2)}</h4>
      <button className="btn btn-warning me-2" onClick={clearCart}>Clear Cart</button>
      <button className="btn btn-success">Checkout</button>
    </div>
  );
}

export default Cart;
