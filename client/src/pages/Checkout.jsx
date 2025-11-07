import React from "react";

export default function Checkout() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("ThankYou for purchasing");
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      <form className="checkout-form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Full Name" required />
        <input type="text" placeholder="Shipping Address" required />
        <input type="text" placeholder="Card Number" required />
        <button type="submit" className="checkout-btn">Complete Purchase</button>
      </form>
    </div>
  );
}
