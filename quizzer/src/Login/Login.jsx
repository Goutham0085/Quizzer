import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [role, setRole] = useState("Student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ role, email, password });

    if (role === "Student") {
      navigate("/student/dashboard");
    } else if (role === "Teacher") {
      navigate("/teacher/dashboard");
    } else if (role === "Admin") {
      navigate("/admin/dashboard");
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
  