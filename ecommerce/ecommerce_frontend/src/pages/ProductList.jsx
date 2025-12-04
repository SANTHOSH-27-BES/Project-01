import React, { useEffect, useState } from "react";
import api from "../api/api";
import ProductCard from "../components/ProductCard";
import "../styles/ProductList.css";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [q, setQ] = useState("");

  useEffect(() => {
  api.get("/api/products/public")  
    .then(res => setProducts(res.data))
    .catch(console.error);
}, []);

  const filtered = products.filter(p => (p.name || "").toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="container">
      <div className="pl-header row" style={{justifyContent:"space-between"}}>
        <div>
          <h2>Products</h2>
          <p className="small">Browse all available products</p>
        </div>

        <div className="pl-search">
          <input className="input" placeholder="Search products..." value={q} onChange={e => setQ(e.target.value)} />
        </div>
      </div>

      <div className="grid-3" style={{marginTop:18}}>
        {filtered.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
