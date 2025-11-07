import React from "react";

export default function Contact() {
  return (
    <div className="contact-container">
      <h2>Contact Us</h2>
      <p>Have questions or feedback? We’d love to hear from you!</p>
      <form className="contact-form" onSubmit={(e)=>{e.preventDefault(); alert('Thanks For your feedback!');}} noValidate>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" required></textarea>
        <button type="submit" className="contact-btn">Send Message</button>
      </form>
    </div>
  );
}
