import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page">
      <div className="contact-hero">
        <h1>Contact GhuroBD</h1>
        <p>We’d love to hear from you. Send us a message.</p>
      </div>
      <div className="container contact-body">
        <form className="contact-form" onSubmit={(e)=>e.preventDefault()}>
          <div className="form-row">
            <label>Name</label>
            <input type="text" placeholder="Your Name" required />
          </div>
          <div className="form-row">
            <label>Email</label>
            <input type="email" placeholder="you@example.com" required />
          </div>
          <div className="form-row">
            <label>Message</label>
            <textarea rows="5" placeholder="How can we help?" required></textarea>
          </div>
          <button type="submit" className="submit-btn">Submit</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;