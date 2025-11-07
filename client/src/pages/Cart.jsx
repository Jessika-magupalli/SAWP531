import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchCart, clearCart } from "../api";

export default function Cart() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setError("");
    setLoading(true);
    try {
      const data = await fetchCart();
      setItems(data.items || []);
    } catch (e) {
      setError("Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onClear = async () => {
    try {
      await clearCart();
      await load();
    } catch (e) {
      alert("Failed to clear cart");
    }
  };

  if (loading) return <div className="cart-container">Loading...</div>;

  return (
    <div className="cart-container">
      <h2>Your Shopping Cart</h2>
      {error && <div style={{color:'red'}}>{error}</div>}
      {items.length === 0 ? (
        <p>Your cart is currently empty.</p>
      ) : (
        <div>
          <ul>
            {items.map((it) => (
              <li key={it.productId}>
                {it.name} x {it.qty} — ₹{it.price}
              </li>
            ))}
          </ul>
          <div style={{marginTop:12}}>
            <button className="btn-primary" onClick={()=>navigate('/payment')} style={{marginRight:8}}>Proceed to Payment</button>
            <button className="btn-primary" onClick={onClear}>Clear Cart</button>
          </div>
        </div>
      )}
    </div>
  );
}
