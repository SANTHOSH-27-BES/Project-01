import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../api/api";
import "../styles/Navbar.css";

export default function Navbar() {

  const { auth, setAuth } = useContext(AuthContext);
  const navigate = useNavigate();

  const logout = async () => {
    try {
      await api.post("/api/auth/logout");   

      
      setAuth({
        isLoggedIn: false,
        role: null,
        userId: null
      });

      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <header className="nav">

     
      <Link to="/" className="brand">Ecommerce</Link>

      

      
      <nav className="nav-right">

        <Link className="nav-link" to="/products">Products</Link>

        {auth.role === "USER" && (
          <Link className="nav-link" to="/cart">Cart</Link>
        )}

        {!auth.isLoggedIn && (
          <Link className="nav-link" to="/login">Login</Link>
        )}

        {auth.isLoggedIn && (
          <button className="nav-logout" onClick={logout}>
            Logout
          </button>
        )}

      </nav>
    </header>
  );
}
