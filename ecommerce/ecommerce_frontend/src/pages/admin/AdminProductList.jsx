import React, { useEffect, useState } from "react";
import api from "../../api/api";
import { useNavigate } from "react-router-dom";
import "../../styles/AdminProductList.css";

export default function AdminProductList() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  
  useEffect(() => {
    api.get("/api/products/public")
      .then(res => setProducts(res.data))
      .catch(console.error);
  }, []);


  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    try {
      await api.delete(`/api/products/admin/${id}`);
      setProducts(products.filter(p => p.id !== id));
      alert("Product deleted!");
    } catch (err) {
      console.error(err);
      alert("Cannot delete product");
    }
  };

  return (
    <div className="admin-list-container">

      <div className="admin-list-header">
        <h1>Manage Products</h1>
        <button
          className="admin-add-btn"
          onClick={() => navigate("/admin/add-product")}
        >
          + Add Product
        </button>
      </div>

      <div className="admin-grid">
        {products.map(p => (
          <div key={p.id} className="admin-product-card">

            <img
              src={p.imageUrl}
              alt={p.name}
              className="admin-product-img"
            />

            <h3 className="admin-product-name">{p.name}</h3>
            <p className="admin-product-price">₹{p.price}</p>

            <div className="admin-card-actions">
              <button
                className="admin-edit-btn"
                onClick={() => navigate(`/admin/edit-product/${p.id}`)}
              >
                Edit
              </button>

              <button
                className="admin-delete-btn"
                onClick={() => deleteProduct(p.id)}
              >
                Delete
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
