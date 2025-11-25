import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="section">
      <h2>Contact Me</h2>

      <p>Email: <strong>richardjamesjacome@gmail.com</strong></p>
      <p>Phone: <strong>09657307599</strong></p>
      <p>Facebook: <strong>Richard James Jacome</strong></p>

      <button className="hero-btn" onClick={() => window.location = "#hero"}>
        Back to Home
      </button>
    </section>
  );
};

export default Contact;
