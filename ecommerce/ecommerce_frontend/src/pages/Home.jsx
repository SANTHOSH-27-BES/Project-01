import React, { useEffect, useState } from "react";
import api from "../api/api";
import "../styles/Home.css";

export default function HomePage() {
  
  
  const categories = [
    { id: 1, name: "Accessories", image: "/category/Accessories.jpg" },
    { id: 2, name: "Jewellery", image: "/category/Jewellery.jpg" },
    { id: 3, name: "Fashion", image: "/category/fashion.jpg" }
  ];

  const [topProducts, setTopProducts] = useState([]);

  useEffect(() => {
    api.get("/api/products/public/top")
      .then(res => setTopProducts(res.data))
      .catch(console.error);
  }, []);

  return (
    <div className="home-container">

     
      <div className="hero-banner">
        <img src="/banner1.jpg" alt="Banner" />
      </div>

     
      <h2 className="section-title">Shop by Category</h2>
      <div className="category-scroll">
        {categories.map(c => (
            <div className="category-card" key={c.id}>
            <img src={c.image} alt={c.name} />
            <p>{c.name}</p>
            </div>
        ))}
        </div>

    </div>
  );
}
