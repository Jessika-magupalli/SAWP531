import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchProducts, addToCart as apiAddToCart } from "../api";

export default function ProductDetails() {
  const { id } = useParams();
  const pid = Number(id);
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
        setError("Failed to load product");
      } finally {
        setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const current = products.find(p => p.id === pid);

  const addToCart = async (p) => {
    try {
      await apiAddToCart(p.id, 1);
      alert(`${p.name} added to cart!`);
    } catch (e) {
      alert("Failed to add to cart");
    }
  };

  if (loading) return <section className="product-details">Loading...</section>;
  if (error) return <section className="product-details" style={{color:'red'}}>{error}</section>;

  return (
    <section className="product-details">
      {current ? (
        <>
          <h2>{current.name}</h2>
          <div style={{display:'flex', gap:24, alignItems:'flex-start', flexWrap:'wrap'}}>
            <img
              src={`https://picsum.photos/seed/prod-${current.id}/600/400`}
              alt={current.name}
              style={{width:400, height:300, objectFit:'cover', borderRadius:8}}
            />
            <div>
              <p style={{fontSize:18, margin:'8px 0'}}>Price: ₹{current.price}</p>
              <p style={{fontSize:14, color:'#666'}}>Stock: {current.stock}</p>
              <button className="btn-primary" onClick={() => addToCart(current)}>Add to Cart</button>
              <div style={{marginTop:12}}>
                <Link to="/products" className="btn-secondary">Back to Products</Link>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <h2>Product #{pid}</h2>
          <p>Product not found.</p>
          <Link to="/products" className="btn-secondary">Back to Products</Link>
        </>
      )}

      {current && (
        <div style={{marginTop:24}}>
          <h3>Related pictures</h3>
          <div className="products-grid">
            {[1,2,3,4].map(k => (
              <div key={k} className="product-card">
                <img
                  src={`https://picsum.photos/seed/prod-${pid}-rel-${k}/300/200`}
                  alt={`Related ${k}`}
                  style={{width:'100%', height:150, objectFit:'cover', borderRadius:8}}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{marginTop:32}}>
        <h3>More products</h3>
        <div className="products-grid">
          {products.filter(p => p.id !== pid).slice(0,8).map(p => (
            <div key={p.id} className="product-card">
              <img
                src={`https://picsum.photos/seed/prod-${p.id}/300/120`}
                alt={p.name}
                style={{width:'100%', height:120, objectFit:'cover', borderRadius:8}}
              />
              <h4>{p.name}</h4>
              <p>₹{p.price}</p>
              <div style={{display:'flex', gap:8}}>
                <Link to={`/products/${p.id}`} className="add-btn" style={{textDecoration:'none'}}>View</Link>
                <button onClick={() => addToCart(p)} className="add-btn">Add</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
