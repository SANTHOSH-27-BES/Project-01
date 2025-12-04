import React from "react";
import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <h4>Get to Know Us</h4>
          <a href="#">About Us</a>
          <a href="#">Careers</a>
          <a href="#">Press Releases</a>
          <a href="#">Our Services</a>
        </div>

        <div>
          <h4>Connect with Us</h4>
          <a href="#">Facebook</a>
          <a href="#">Twitter</a>
          <a href="#">Instagram</a>
        </div>

        <div>
          <h4>Make Money with Us</h4>
          <a href="#">Sell on OurSite</a>
          <a href="#">Become an Affiliate</a>
          <a href="#">Advertise Your Products</a>
        </div>

        <div>
          <h4>Let Us Help You</h4>
          <a href="#">Your Account</a>
          <a href="#">Returns</a>
          <a href="#">Shipping Rates</a>
          <a href="#">Help Center</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 YourStore — All Rights Reserved.</p>
      </div>
    </footer>
  );
}
