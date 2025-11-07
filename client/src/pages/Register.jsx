import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register as apiRegister } from "../api";

export default function Register() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!username.includes('@') || !username.includes('.com')) {
      alert('Please enter a valid email that includes @ and .com');
      return;
    }
    setError("");
    setLoading(true);
    try {
      await apiRegister(username, password);
      navigate("/login");
    } catch (e) {
      const msg = e?.response?.data?.error || e?.message || 'Registration failed.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-header">
          <img src="/logo.png" alt="ShopEasy Logo" className="auth-logo" />
          <h1 className="auth-title">Welcome to ShopEasy 🛍️</h1>
          <p className="auth-subtitle">
            Create an account and start exploring amazing deals!
          </p>
        </div>

        <form onSubmit={handleRegister} noValidate>
          <input type="email" value={username} onChange={(e)=>setUsername(e.target.value)} placeholder="Email" required />
          <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" required />
          {error && <div style={{color:'red', marginBottom:8}}>{error}</div>}
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <div className="auth-footer">
          Already have an account? <a href="/login">Login</a>
        </div>
      </div>
    </div>
  );
}
