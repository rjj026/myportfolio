import React from "react";
import profileImg from "../assets/richard.jpg"; // ← Add your image here

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <img src={profileImg} alt="Profile" className="hero-img" />

      <h1>Hello, I'm <span>Richard James Jacome</span></h1>

      <p>A passionate Web Developer building modern & responsive websites.</p>

      <button onClick={() => window.location = "#contact"} className="hero-btn">
        Contact Me
      </button>
    </section>
  );
};

export default Hero;

