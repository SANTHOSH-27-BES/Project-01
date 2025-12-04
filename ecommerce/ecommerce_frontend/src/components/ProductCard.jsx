import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ProductCard.css";

export default function ProductCard({ product }) {
  const nav = useNavigate();

  return (
    <article className="product-card" onClick={() => nav(`/product/${product.id}`)}>
      <div className="pc-image">
        <img src={product.imageUrl || "/placeholder.png"} alt={product.name} />
      </div>
      <div className="pc-body">
        <h3 className="pc-title">{product.name}</h3>
        <div className="pc-row">
          <div className="pc-price">₹{product.price}</div>
          <div className="pc-rating small">{product.avgRating?.toFixed(1) || "0.0"} ★</div>
        </div>
        <p className="pc-desc small">{product.description ? product.description.slice(0, 80) + (product.description.length>80?"...":"") : ""}</p>
      </div>
    </article>
  );
}
