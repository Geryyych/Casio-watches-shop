import React from "react";
import "./App.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-columns">
          <div className="footer-column">
            <h3>Products</h3>
            <ul>
              <li><a href="/catalog">Watches</a></li>
              <li><a href="https://www.casio.com/europe/scientific-calculators/">Calculators</a></li>
              <li><a href="https://www.casio.com/intl/electronic-musical-instruments/">Electronic Musical Instruments</a></li>
              <li><a href="https://www.casio-intl.com/asia/en/projector/">Projectors</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Customer Support</h3>
            <ul>
              <li><a href="https://www.casio.com/intl/support/contact/">Contact Us</a></li>
              <li><a href="https://www.casio.com/intl/support/faq/">FAQs</a></li>
              <li><a href="https://www.casio.com/intl/product-registration/">Product Registration</a></li>
              <li><a href="https://www.casio.com/us/watches-warranties/">Warranty Information</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Corporate</h3>
            <ul>
              <li><a href="/">About CASIO</a></li>
              <li><a href="/">News</a></li>
              <li><a href="https://world.casio.com/ir/">Investor Relations</a></li>
              <li><a href="https://world.casio.com/csr/">Sustainability</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Legal</h3>
            <ul>
              <li><a href="https://world.casio.com/privacy/">Privacy Policy</a></li>
              <li><a href="https://www.casio.com/us/return-policy/">Credit Policy</a></li>
              <li><a href="https://www.casio.com/europe/terms/">Terms of Use</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-links">
            <a href="/">Home</a>
            <a href="/support">Support</a>
            <a href="https://world.casio.com/">Corporate TOP</a>
            <a href="https://www.casio.com/intl/">International</a>
          </div>
          <div className="copyright">
            &copy; 2025 CASIO COMPUTER CO., LTD.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;