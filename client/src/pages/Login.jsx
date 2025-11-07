import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login as apiLogin } from "../api";

export default function Login({ onLogin }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!username.includes('@') || !username.includes('.com')) {
      alert('Please enter a valid email that includes @ and .com');
      return;
    }
    setLoading(true);
    try {
      const { token } = await apiLogin(username, password);
      onLogin(token);
      navigate("/");
    } catch (err) {
      alert('Account not found or wrong password. If this is a new account, please register.');
      navigate('/register');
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
            Log in to continue shopping your favorites.
          </p>
        </div>

        <form onSubmit={handleLogin} noValidate>
          <input type="email" value={username} onChange={(e)=>setUsername(e.target.value)} placeholder="Email" required />
          <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" required />
          
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
