import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart,
} from "./CartSlice";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import QRCode from "react-qr-code";
import "./Cart.css";

const MERCHANT_UPI_ID = "9949148041@axl";
const MERCHANT_NAME = "HarshaStore";

function Cart() {
  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const [showQR, setShowQR] = useState(false);

  const total = cartItems.reduce((sum, item) => {
    return sum + Number(item.price) * Number(item.quantity || 1);
  }, 0);

  const upiLink = `upi://pay?pa=${MERCHANT_UPI_ID}&pn=${MERCHANT_NAME}&tn=${MERCHANT_NAME}&am=${total.toFixed(2)}&cu=INR`;

  // CLEAR CART FUNCTION
  const handleClearCart = () => {
    if (cartItems.length === 0) {
      toast.info("Your cart is already empty!");
      return;
    }

    dispatch(clearCart());
    setShowQR(false);
    toast.success("Cart cleared successfully!");
  };

  return (
    <div className="cart-container">
      <ToastContainer position="bottom-center" autoClose={2000} />

      <h1>🛒 My Cart</h1>

      {cartItems.length === 0 ? (
        <h2>Your Cart is Empty 😔</h2>
      ) : (
        <>
          <button
            type="button"
            className="clear-cart-btn"
            onClick={handleClearCart}
          >
            🗑️ Clear Cart
          </button>

          {cartItems.map((item) => {
            const quantity = Number(item.quantity) || 1;
            const price = Number(item.price) || 0;
            const subtotal = price * quantity;

            return (
              <div className="cart-item" key={item.name}>
                <img src={item.image} alt={item.name} />

                <div className="cart-details">
                  <h3>{item.name}</h3>

                  <p>Price: ₹{price}</p>

                  <div className="cart-quantity">
                    <button
                      type="button"
                      disabled={quantity <= 1}
                      onClick={() =>
                        dispatch(decrementQuantity(item))
                      }
                    >
                      −
                    </button>

                    <span>{quantity}</span>

                    <button
                      type="button"
                      onClick={() =>
                        dispatch(incrementQuantity(item))
                      }
                    >
                      +
                    </button>
                  </div>

                  <p>Subtotal: ₹{subtotal}</p>
                </div>

                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => {
                    dispatch(removeFromCart(item));
                    toast.success("Item removed from cart!");
                  }}
                >
                  Remove
                </button>
              </div>
            );
          })}

          <h2 className="cart-total">
            Total Amount: ₹{total.toFixed(2)}
          </h2>

          <button
            type="button"
            className="pay-btn"
            onClick={() => setShowQR(!showQR)}
          >
            {showQR ? "Hide QR" : "Pay via UPI"}
          </button>

          {showQR && (
            <div className="qr-box" style={{ textAlign: "center", marginTop: "20px" }}>
              <h4>Scan UPI QR to Pay ₹{total.toFixed(2)}</h4>

              <QRCode value={upiLink} size={200} />

              <p>Pay to: {MERCHANT_NAME}</p>
              <p>UPI ID: {MERCHANT_UPI_ID}</p>
              <p>Amount: ₹{total.toFixed(2)}</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Cart;