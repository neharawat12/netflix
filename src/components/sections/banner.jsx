import React from "react";
import "../../style/modules/banner.css";

const Banner = () => {
  return (
    <div className="hero">
      <div className="hero-img"></div>

      <div className="hero-content">
        <h1>
          Unlimited movies, <br />
          shows, and more
        </h1>

        <p className="sub1">Starts at ₹149. Cancel at any time.</p>

        <p className="sub2">
          Ready to watch? Enter your email to create or restart your membership.
        </p>

        <div className="email-box">
          <input type="email" placeholder="Email address" />
          <button>Get Started </button>
        </div>
      </div>
    </div>
  );
};

console.log( Banner)

export default Banner;
