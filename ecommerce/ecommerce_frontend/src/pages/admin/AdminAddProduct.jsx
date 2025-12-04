import React, { useState } from "react";
import api from "../../api/api";
import "../../styles/AdminAddProduct.css";

export default function AdminAddProduct() {

  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    description: ""
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fd = new FormData();

    fd.append(
      "product",
      new Blob([JSON.stringify(product)], { type: "application/json" })
    );

    if (image) fd.append("image", image);

    try {
      const res = await api.post("/api/products/admin", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Product added successfully!");
      console.log(res.data);

    } catch (err) {
      console.log(err);
      alert("Failed to add product");
    }
  };

  return (
    <div className="admin-add-container">

      <div className="admin-add-card">
        <h2 className="admin-title">Add New Product</h2>

        <form className="admin-add-form" onSubmit={handleSubmit}>

          <label>Name</label>
          <input
            type="text"
            placeholder="Product name"
            required
            onChange={e => setProduct({ ...product, name: e.target.value })}
          />

          <label>Price</label>
          <input
            type="number"
            placeholder="Price"
            required
            onChange={e => setProduct({ ...product, price: e.target.value })}
          />

          <label>Category</label>
          <input
            type="text"
            placeholder="Category"
            required
            onChange={e => setProduct({ ...product, category: e.target.value })}
          />

          <label>Description</label>
          <textarea
            placeholder="Product description"
            required
            onChange={e => setProduct({ ...product, description: e.target.value })}
          />

          <label>Image</label>
          <input type="file" accept="image/*" onChange={handleImage} />

          {preview && (
            <img src={preview} alt="preview" className="admin-img-preview" />
          )}

          <button className="admin-btn" type="submit">
            Add Product
          </button>

        </form>
      </div>

    </div>
  );
}
