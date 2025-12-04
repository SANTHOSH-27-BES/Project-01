import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import "../styles/Signup.css";

import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

export default function Signup() {
  const nav = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/api/auth/signup", form);
      alert("Account created! Please login.");
      nav("/login");
    } catch (err) {
      console.error(err);
      alert("Signup failed");
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">

        <h2>Create Account</h2>
        <p className="signup-sub">Join us today!</p>

        <form onSubmit={submit}>

          
          <div className="signup-input-box">
            <FaUser className="signup-icon" />
            <input
              type="text"
              placeholder="Full Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          
          <div className="signup-input-box">
            <FaEnvelope className="signup-icon" />
            <input
              type="email"
              placeholder="Email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

         
          <div className="signup-input-box">
            <FaLock className="signup-icon" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            {showPassword ? (
              <AiFillEyeInvisible
                className="signup-eye"
                onClick={() => setShowPassword(false)}
              />
            ) : (
              <AiFillEye
                className="signup-eye"
                onClick={() => setShowPassword(true)}
              />
            )}
          </div>

          <button type="submit" className="signup-btn">
            Signup
          </button>

          <p className="signup-login-link" onClick={() => nav("/login")}>
            Already have an account? Login
          </p>

        </form>
      </div>
    </div>
  );
}
