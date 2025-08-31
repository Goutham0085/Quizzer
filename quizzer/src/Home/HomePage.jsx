
import React from 'react';
import Navbar from './Navbar';
import { Link } from 'react-router-dom';
import './HomePage.css';

export default function HomePage() {
  return (
    <div className="home-page">
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Welcome to Quizzer</h1>
            <h2>IIT Excellence in Online Assessment</h2>
            <p>
              Experience cutting-edge examination technology powered by the innovation 
              and academic excellence of the Indian Institutes of Technology. 
              Our platform delivers seamless, secure, and sophisticated online assessments.
            </p>
            <div className="hero-buttons">
              <Link to="/login" className="btn btn-primary">Get Started</Link>
              <Link to="#features" className="btn btn-outline">Learn More</Link>
            </div>
          </div>
          <div className="hero-image">
            <div className="floating-card">
              <div className="card-header">📊 Quiz Analytics</div>
              <div className="progress-bar">
                <div className="progress" style={{width: '75%'}}></div>
              </div>
              <div className="stats">
                <span>85% Success Rate</span>
                <span>1,200+ Students</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <h2>Why Choose Quizzer?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Precision Testing</h3>
              <p>Advanced algorithms ensure accurate assessment and instant grading with detailed analytics.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Lightning Fast</h3>
              <p>Real-time quiz delivery and results processing with minimal latency and maximum reliability.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure & Reliable</h3>
              <p>Bank-grade security with encrypted data transmission and comprehensive anti-cheating measures.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <h2>Trusted by Top Institutions</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">23</div>
              <div className="stat-label">IIT Campuses</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50K+</div>
              <div className="stat-label">Students Assessed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Uptime</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Faculty Members</div>
            </div>
          </div>
        </div>
      </section>

      {/* IIT Showcase */}
      <section className="iit-showcase">
        <div className="container">
          <h2>Powered by IIT Innovation</h2>
          <div className="iit-grid">
            <div className="iit-card">
              <h3>IIT Bombay</h3>
              <p>Advanced Computer Science algorithms for intelligent question distribution and adaptive testing.</p>
              <div className="tech-tags">
                <span>Machine Learning</span>
                <span>AI Proctoring</span>
              </div>
            </div>
            <div className="iit-card">
              <h3>IIT Delhi</h3>
              <p>Robust infrastructure design ensuring scalability for thousands of concurrent users.</p>
              <div className="tech-tags">
                <span>Cloud Computing</span>
                <span>Distributed Systems</span>
              </div>
            </div>
            <div className="iit-card">
              <h3>IIT Madras</h3>
              <p>Cybersecurity frameworks protecting against sophisticated threats and ensuring data integrity.</p>
              <div className="tech-tags">
                <span>Cryptography</span>
                <span>Security Protocols</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <div className="container">
          <h2>Ready to Experience Excellence?</h2>
          <p>Join thousands of educators and students who trust Quizzer for their assessment needs.</p>
          <div className="cta-buttons">
            <Link to="/login" className="btn btn-primary btn-large">Start Your Journey</Link>
            <Link to="/contact" className="btn btn-outline btn-large">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
