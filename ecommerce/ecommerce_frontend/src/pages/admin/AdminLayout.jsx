import React from "react";
import { Link, Outlet } from "react-router-dom";
import "../../styles/AdminLayout.css";

export default function AdminLayout() {
  return (
    <div className="admin-layout">

      
      <div className="admin-sidebar">
        <h2 className="sidebar-title">Admin Panel</h2>

        <ul className="sidebar-links">
          <li><Link to="/admin/add-product">Add Product</Link></li>
          <li><Link to="/admin/products">View Products</Link></li>
        </ul>
      </div>

     
      <div className="admin-content">
        <Outlet /> 
      </div>

    </div>
  );
}
