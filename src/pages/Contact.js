import React, { useState } from 'react';
import '../styles/Pages.css';
import '../styles/Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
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

    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <div className="content-section">
      <h1>Contact Us</h1>
      <p>Get in touch with us. We'd love to hear from you!</p>


      <div className="contact-main-grid">

        <div className="contact-left-column">
          <div className="contact-info-box">
            <h2>Contact Information</h2>
            <p><strong>📞 Phone:</strong> +91 XXXX XXXXXX</p>
            <p><strong>📧 Email:</strong> info@metavaratech.com</p>
          </div>

          <div className="address-box">
            <h2>Our Address</h2>
            <p>HNO:01 SRIMAN NILAYAM</p>
            <p>MEENAKSHI LAYOUT</p>
            <p>SIDDAPURA</p>
            <p>Bangalore, Karnataka – 560066</p>
            <p>India</p>
          </div>
        </div>


        <div className="contact-form-section">
          <h2>Send Us a Message</h2>
          {submitted ? (
            <div className="success-message">
              <p>✓ Thank you! Your message has been sent successfully.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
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

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Your message here..."
                ></textarea>
              </div>

              <button type="submit" className="submit-button">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>


      <div className="map-section-full">
        <h2>Our Location</h2>
        <div className="map-container">
          <iframe
            title="Metavara Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.6891234567890!2d77.5945!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjgiTiA3N8KwMzUnNDAuMiJF!5e0!3m2!1sen!2sin!4v1234567890"
            width="100%"
            height="400"
            style={{ border: 0, borderRadius: '10px' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
