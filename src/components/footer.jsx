import React from "react";
import "../style/modules/footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-top">
        <p>Ready to watch? Enter your email to create or restart your membership.</p>

        <div className="email-box">
          <input type="email" placeholder="Email address" />
          <button>Get Started </button>
        </div>
      </div>

      <p className="help-text">Questions? Call 000-800-919-1743</p>

     
      <div className="footer-links">
        <div>
          <a href="faq">FAQ</a>
          <a href="investor">Investor Relations</a>
          <a href="privacy">Privacy</a>
          <a href="speed">Speed Test</a>
        </div>

        <div>
          <a href="help">Help Centre</a>
          <a href="jobs">Jobs</a>
          <a href="cookie">Cookie Preferences</a>
          <a href="legal">Legal Notices</a>
        </div>

        <div>
          <a href="account">Account</a>
          <a href="ways">Ways to Watch</a>
          <a href="corporate">Corporate Information</a>
          <a href="only">Only on Netflix</a>
        </div>

        <div>
          <a href="media">Media Centre</a>
          <a href="terms">Terms of Use</a>
          <a href="contact">Contact Us</a>
        </div>
      </div>

      <div className="language-box">
        <select>
        <option>English</option>
        <option>Hindi</option>
          </select>
      </div>

      <p className="country">Netflix India</p>

      <p className="captcha">
        This page is protected by Google reCAPTCHA to ensure you're not a bot.  
        <a href="learn"> Learn more.</a>
      </p>

    </footer>
  );
};
console.log(Footer)

export default Footer;
