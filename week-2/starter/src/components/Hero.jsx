import { Link } from 'react-router-dom';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-label">Autumn / Winter '26</span>
        <h1 className="hero-title">
          Dress with<br />
          <span className="hero-title-accent">intention.</span>
        </h1>
        <p className="hero-text">
          Considered essentials and quiet statement pieces — made to be worn,
          kept, and loved season after season.
        </p>
        <div className="hero-buttons">
          <Link to="/products" className="btn-primary">Shop New In</Link>
          <Link to="/products" className="btn-outline">Explore the Edit</Link>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-visual-bg"></div>
        <span className="hero-watermark">S</span>
        <div className="hero-featured-card">
          <div className="hero-featured-swatch"></div>
          <div>
            <div className="hero-featured-label">Featured</div>
            <div className="hero-featured-name">The Tailored Blazer</div>
            <div className="hero-featured-price">$248</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
