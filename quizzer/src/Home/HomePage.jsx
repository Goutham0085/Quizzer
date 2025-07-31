
import React from 'react';
import Navbar from './Navbar';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="home-page">
      <Navbar />
      <div className="hero">
        <h1>A Seamless Platform for Online Assessments</h1>
        <Link to="/login" className="primary-btn" style={{ top: "300px" }}>Login to Get Started</Link>
      </div>
    </div>
  );
}
