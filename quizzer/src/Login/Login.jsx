import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [role, setRole] = useState("Student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          role: role.toUpperCase()
        }),
      });

      if (response.ok) {
        const userData = await response.json();
        // Store user data in localStorage
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("userRole", userData.role);
        localStorage.setItem("userId", userData.id);
        
        // Navigate based on role
        if (role === "Student") {
          navigate("/student/dashboard");
        } else if (role === "Teacher") {
          navigate("/teacher/dashboard");
        } else if (role === "Admin") {
          navigate("/admin/dashboard");
        }
      } else {
        alert("Invalid credentials. Please try again.");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed. Please check your connection and try again.");
    }
  };

  return (
    <div className="login-page">
      <nav className="navbar">
        <div className="logo">Quizzer</div>
        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">About Us</a>
          <a href="#">Contact</a>
          <button className="nav-login-btn">Login</button>
        </div>
      </nav>

      <div className="login-container">
        <form className="login-box" onSubmit={handleSubmit}>
          <h2>Welcome Back!</h2>

          <label>Select Your Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option>Student</option>
            <option>Teacher</option>
            <option>Admin</option>
          </select>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
  