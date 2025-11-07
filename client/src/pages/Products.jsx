import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts, addToCart as apiAddToCart } from "../api";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await fetchProducts();
        if (mounted) setProducts(data);
      } catch (e) {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const addToCart = async (p) => {
    try {
      await apiAddToCart(p.id, 1);
      alert(`${p.name} added to cart!`);
    } catch (e) {
      alert("Failed to add to cart");
    }
  };

  if (loading) return <div className="products-container">Loading...</div>;
  if (error) return <div className="products-container" style={{color:'red'}}>{error}</div>;

  return (
    <div className="products-container">
      <h2>Our Products</h2>
      <div className="products-grid">
        {products.slice(0,20).map((p) => (
          <div key={p.id} className="product-card">
            <Link to={`/products/${p.id}`} style={{textDecoration:'none', color:'inherit'}}>
              <img
                src={`https://picsum.photos/seed/prod-${p.id}/300/150`}
                alt={p.name}
                style={{width:'100%', height:150, objectFit:'cover', borderRadius:8}}
              />
              <h3>{p.name}</h3>
            </Link>
            <p>₹{p.price}</p>
            <p style={{fontSize:12, color:'#666'}}>Stock: {p.stock}</p>
            <button onClick={() => addToCart(p)} className="add-btn">Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}
