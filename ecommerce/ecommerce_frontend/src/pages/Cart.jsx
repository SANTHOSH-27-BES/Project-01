import React, { useEffect, useState, useContext } from "react";
import api from "../api/api";
import "../styles/Cart.css";
import { AuthContext } from "../context/AuthContext";

export default function Cart() {
  const { auth } = useContext(AuthContext);
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (!auth.userId) return; 

    api.get(`/api/cart/${auth.userId}`)
      .then(res => setItems(res.data || []))
      .catch(err => console.error("Fetch cart error:", err));
  }, [auth.userId]);

  const removeItem = async (id) => {
    try {
      await api.delete(`/api/cart/item/${id}`);
      setItems(items.filter(i => i.id !== id));
    } catch (err) {
      console.error(err);
      alert("Remove failed");
    }
  };

  return (
    <div className="container">
      <h1>Your Cart</h1>

      <div style={{ marginTop: 12 }}>
        {items.length === 0 && (
          <div className="card"><p>Your cart is empty</p></div>
        )}

        {items.map(it => (
          <div key={it.id} className="card cart-item">
            <div className="cart-left">
              <img src={it.product.imageUrl || "/placeholder.png"} alt="" />
              <div className="cart-info">
                <div className="cart-name">{it.product.name}</div>
                <div className="small">Qty: {it.quantity}</div>
              </div>
            </div>

            <div className="cart-right">
              <div className="cart-price">₹{it.product.price}</div>
              <button
                className="btn btn-ghost"
                onClick={() => removeItem(it.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
