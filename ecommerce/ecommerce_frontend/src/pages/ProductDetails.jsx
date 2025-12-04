import React, { useEffect, useState, useContext } from "react";
import api from "../api/api";
import { useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles/ProductDetails.css";

export default function ProductDetails() {

  const { id } = useParams();
  const { auth } = useContext(AuthContext);

  const [product, setProduct] = useState(null);

  useEffect(() => {
    api.get(`/api/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(console.error);
  }, [id]);

  const addToCart = async () => {
    if (!auth.isLoggedIn) {
      alert("Please login to add to cart");
      return;
    }

    try {
        await api.post("/api/cart/add", {
        userId: auth.userId,
        productId: Number(id),
        quantity: 1    
      });
      alert("Added to cart!");

    } catch (err) {
      console.error(err);
      alert("Could not add to cart.");
    }
  };

  if (!product) return <div>Loading...</div>;

  return (
    <div className="product-details-container">
      
      <img className="pd-img" src={product.imageUrl} alt={product.name} />

      <div className="pd-info">
        <h2>{product.name}</h2>
        <p className="pd-price">₹{product.price}</p>

        <p className="pd-desc">{product.description}</p>

        <button onClick={addToCart} className="pd-cart-btn">
          Add to Cart
        </button>
      </div>

    </div>
  );
}
