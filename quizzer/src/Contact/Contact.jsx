import React, { useState } from 'react';
import Navbar from '../Home/Navbar';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    campus: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        campus: ''
      });
    }, 3000);
  };

  return (
    <div className="contact-page">
      <Navbar />
      
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <h1>Get in Touch</h1>
          <p>Connect with our team of IIT experts and education innovators</p>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="contact-main">
        <div className="container">
          <div className="contact-grid">
            
            {/* Contact Form */}
            <div className="contact-form-section">
              <h2>Send us a Message</h2>
              {submitted ? (
                <div className="success-message">
                  <div className="success-icon">✓</div>
                  <h3>Thank you for reaching out!</h3>
                  <p>We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Your full name"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="subject">Subject</label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select a topic</option>
                        <option value="technical-support">Technical Support</option>
                        <option value="feature-request">Feature Request</option>
                        <option value="partnership">Partnership Inquiry</option>
                        <option value="academic-collaboration">Academic Collaboration</option>
                        <option value="general">General Inquiry</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="campus">IIT Campus (if applicable)</label>
                      <select
                        id="campus"
                        name="campus"
                        value={formData.campus}
                        onChange={handleChange}
                      >
                        <option value="">Select campus</option>
                        <option value="iit-bombay">IIT Bombay</option>
                        <option value="iit-delhi">IIT Delhi</option>
                        <option value="iit-madras">IIT Madras</option>
                        <option value="iit-kanpur">IIT Kanpur</option>
                        <option value="iit-kharagpur">IIT Kharagpur</option>
                        <option value="iit-roorkee">IIT Roorkee</option>
                        <option value="iit-guwahati">IIT Guwahati</option>
                        <option value="iit-hyderabad">IIT Hyderabad</option>
                        <option value="other">Other IIT</option>
                        <option value="non-iit">Non-IIT Institution</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="6"
                      placeholder="Tell us about your inquiry, requirements, or how we can help you..."
                    ></textarea>
                  </div>

                  <button type="submit" className="submit-btn">
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Contact Information */}
            <div className="contact-info-section">
              <h2>Connect with Us</h2>
              
              <div className="contact-info-card">
                <div className="info-item">
                  <div className="info-icon">📍</div>
                  <div className="info-content">
                    <h3>Headquarters</h3>
                    <p>IIT Bombay Campus<br/>Powai, Mumbai 400076<br/>Maharashtra, India</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">📞</div>
                  <div className="info-content">
                    <h3>Phone</h3>
                    <p>+91 22 2572 2545<br/>+91 22 2576 4545</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">✉️</div>
                  <div className="info-content">
                    <h3>Email</h3>
                    <p>support@quizzer.iit.ac.in<br/>partnerships@quizzer.iit.ac.in</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">🕒</div>
                  <div className="info-content">
                    <h3>Support Hours</h3>
                    <p>Mon - Fri: 9:00 AM - 6:00 PM IST<br/>Weekend: Emergency support only</p>
                  </div>
                </div>
              </div>

              {/* IIT Network */}
              <div className="iit-network">
                <h3>IIT Network Support</h3>
                <div className="network-grid">
                  <div className="network-item">
                    <strong>Northern Region</strong>
                    <span>IIT Delhi, IIT Roorkee</span>
                  </div>
                  <div className="network-item">
                    <strong>Western Region</strong>
                    <span>IIT Bombay, IIT Gandhinagar</span>
                  </div>
                  <div className="network-item">
                    <strong>Southern Region</strong>
                    <span>IIT Madras, IIT Hyderabad</span>
                  </div>
                  <div className="network-item">
                    <strong>Eastern Region</strong>
                    <span>IIT Kharagpur, IIT Guwahati</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>How secure is the platform?</h3>
              <p>Our platform uses bank-grade encryption and has been audited by IIT cybersecurity experts. All data is protected with multi-layered security protocols.</p>
            </div>
            <div className="faq-item">
              <h3>Can we integrate with existing LMS?</h3>
              <p>Yes! Quizzer supports integration with popular Learning Management Systems including Moodle, Canvas, and custom IIT platforms.</p>
            </div>
            <div className="faq-item">
              <h3>What about technical support?</h3>
              <p>We provide 24/7 technical support during exam periods and regular business hours support for setup and training.</p>
            </div>
            <div className="faq-item">
              <h3>Is there a mobile app?</h3>
              <p>Yes, our mobile app is available for both iOS and Android, designed specifically for student quiz participation with offline capabilities.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
