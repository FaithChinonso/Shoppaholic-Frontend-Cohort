function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div className="footer-logo">
            <span className="footer-logo-dark">shopper</span>
            <span className="footer-logo-accent">holic</span>
          </div>
          <p className="footer-about">
            Considered fashion for a life worth dressing for. Designed in studio, made to last.
          </p>
          <div className="footer-social">
            <span className="footer-social-icon"><i className="ri-instagram-line"></i></span>
            <span className="footer-social-icon"><i className="ri-pinterest-line"></i></span>
            <span className="footer-social-icon"><i className="ri-tiktok-line"></i></span>
          </div>
        </div>

        <div>
          <div className="footer-heading">Shop</div>
          <div className="footer-links">
            <span>Women</span>
            <span>Men</span>
            <span>Accessories</span>
            <span>Footwear</span>
            <span className="sale">Sale</span>
          </div>
        </div>

        <div>
          <div className="footer-heading">Help</div>
          <div className="footer-links">
            <span>Shipping</span>
            <span>Returns</span>
            <span>Size guide</span>
            <span>Contact us</span>
          </div>
        </div>

        <div>
          <div className="footer-heading">Join the list</div>
          <p className="footer-newsletter-text">
            10% off your first order, plus early access to new drops.
          </p>
          <div className="footer-newsletter-form">
            <input className="footer-newsletter-input" placeholder="Email address" />
            <button className="footer-newsletter-btn">Join</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <span>&copy; 2026 shopperholic. All rights reserved.</span>
          <span className="footer-legal">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Cookies</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
