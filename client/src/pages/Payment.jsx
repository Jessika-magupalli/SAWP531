import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Payment() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [card, setCard] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePay = async (e) => {
    e.preventDefault();
    if (!name || !card || !expiry || !cvv) return;
    setLoading(true);
    try {
      await new Promise(r => setTimeout(r, 600));
      navigate("/checkout");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-container">
      <h2>Payment</h2>
      <form className="checkout-form" onSubmit={handlePay} noValidate>
        <input type="text" placeholder="Name on Card" value={name} onChange={(e)=>setName(e.target.value)} required />
        <input type="text" placeholder="Card Number" value={card} onChange={(e)=>setCard(e.target.value)} required />
        <input type="text" placeholder="MM/YY" value={expiry} onChange={(e)=>setExpiry(e.target.value)} required />
        <input type="password" placeholder="CVV" value={cvv} onChange={(e)=>setCvv(e.target.value)} required />
        <button type="submit" className="checkout-btn" disabled={loading}>{loading?"Processing...":"Pay Now"}</button>
      </form>
    </div>
  );
}
