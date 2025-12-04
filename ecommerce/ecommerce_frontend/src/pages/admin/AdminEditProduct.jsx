import React, { useEffect, useState } from "react";
import api from "../../api/api";
import { useNavigate, useParams } from "react-router-dom";

export default function AdminEditProduct() {
  const { id } = useParams();
  const nav = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    api.get(`/api/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/api/products/admin/${id}`, product);
      alert("Updated");
      nav("/admin/products");
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  if (!product) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <div className="card" style={{maxWidth:760, margin:"0 auto"}}>
        <h2>Edit Product</h2>
        <form onSubmit={submit} style={{display:"grid", gap:12, marginTop:12}}>
          <input className="input" placeholder="Name" value={product.name} onChange={e => setProduct({...product, name: e.target.value})} />
          <textarea className="input" placeholder="Description" rows={4} value={product.description} onChange={e => setProduct({...product, description: e.target.value})} />
          <input className="input" placeholder="Price" value={product.price} onChange={e => setProduct({...product, price: e.target.value})} />
          <input className="input" placeholder="Quantity" value={product.quantity} onChange={e => setProduct({...product, quantity: e.target.value})} />
          <div style={{display:"flex", gap:8}}>
            <button className="btn btn-primary" type="submit">Save</button>
            <button className="btn btn-ghost" type="button" onClick={() => nav("/admin/products")}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
