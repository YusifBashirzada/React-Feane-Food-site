import React from 'react';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaPinterestP } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer_section">
      <div className="container">
        <div className="footer_grid_container">
          
          {/* Sol: Contact */}
          <div className="footer_col">
            <h4>Contact Us</h4>
            <div className="contact_link_box">
              <a href="#"><span>📍 Location</span></a>
              <a href="#"><span>📞 Call +01 1234567890</span></a>
              <a href="#"><span>✉ demo@gmail.com</span></a>
            </div>
          </div>

          {/* Orta: Logo & Social */}
          <div className="footer_col">
            <div className="footer_detail">
              <a href="/" className="footer-logo">Feane</a>
              <p>
                Necessary, making this the first true generator on the Internet. 
                It uses a dictionary of over 200 Latin words, combined with
              </p>
              <div className="footer_social">
                <a href="#"><FaFacebookF /></a>
                <a href="#"><FaTwitter /></a>
                <a href="#"><FaLinkedinIn /></a>
                <a href="#"><FaInstagram /></a>
                <a href="#"><FaPinterestP /></a>
              </div>
            </div>
          </div>

          {/* Sağ: Opening Hours */}
          <div className="footer_col">
            <h4>Opening Hours</h4>
            <p>Everyday</p>
            <p>10.00 Am - 10.00 Pm</p>
          </div>

        </div>

        {/* Copyright Hissəsi */}
        <div className="footer-info">
          <p>&copy; 2026 All Rights Reserved By Free Html Templates</p>
          <p>&copy; Distributed By ThemeWagon</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;