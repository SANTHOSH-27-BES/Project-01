import React, { useState, useContext } from "react";
import "../styles/Login.css";
import api from "../api/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

import { FaUser, FaLock } from "react-icons/fa";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

export default function Login() {
  const { setAuth } = useContext(AuthContext);
  const nav = useNavigate();

  const [data, setData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async () => {
    if (!data.email || !data.password) {
      alert("Please enter all fields");
      return;
    }

    try {
      const res = await api.post("/api/auth/login", data);

      
      const { token, role, userId } = res.data;

      
      sessionStorage.setItem("token", token);
      sessionStorage.setItem("role", role);
      sessionStorage.setItem("userId", userId);

     
      setAuth({
        isLoggedIn: true,
        role,
        userId,
      });

      
      if (role === "ADMIN") {
        nav("/admin/add-product");
      } else {
        nav("/");
      }

    } catch (err) {
      console.error(err);
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-container">
      <h2>Welcome Back</h2>
      <p className="login-sub">Login to continue</p>

      
      <div className="input-box">
        <FaUser className="icon" />
        <input
          type="email"
          placeholder="Enter your email"
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />
      </div>

      
      <div className="input-box">
        <FaLock className="icon" />
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          onChange={(e) => setData({ ...data, password: e.target.value })}
        />
        {showPassword ? (
          <AiFillEyeInvisible
            className="eye-icon"
            onClick={() => setShowPassword(false)}
          />
        ) : (
          <AiFillEye
            className="eye-icon"
            onClick={() => setShowPassword(true)}
          />
        )}
      </div>

      <button className="login-btn" onClick={handleSubmit}>
        Login
      </button>

      <p className="signup-link">
        Don't have an account?{" "}
        <span onClick={() => nav("/signup")}>Create one</span>
      </p>
    </div>
  );
}
