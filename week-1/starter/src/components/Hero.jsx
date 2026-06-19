/**
 * Hero Component
 *
 * The large hero banner on the home page with:
 *  - Left panel: olive background with heading, description, and CTA buttons
 *  - Right panel: visual placeholder with gradient and a featured product card
 *
 * LEARNING GOALS:
 *  - Creating complex JSX layouts with nested elements
 *  - Using JSX expressions with curly braces {}
 *  - Using Link for navigation buttons
 *
 * CSS CLASSES: "hero", "hero-content", "hero-label", "hero-title",
 *   "hero-title-accent", "hero-text", "hero-buttons", "btn-primary",
 *   "btn-outline", "hero-visual", "hero-visual-bg", "hero-watermark",
 *   "hero-featured-card", "hero-featured-swatch", etc.
 */

import { Link } from 'react-router-dom';

function Hero() {
  // TODO (Step 1): Return a <section className="hero">
  //   It has TWO children: the content panel and the visual panel

  // TODO (Step 2): Build the LEFT panel (hero-content)
  //   <div className="hero-content">
  //     <span className="hero-label">Autumn / Winter '26</span>
  //     <h1 className="hero-title">
  //       Dress with<br />
  //       <span className="hero-title-accent">intention.</span>
  //     </h1>
  //     <p className="hero-text">
  //       Considered essentials and quiet statement pieces — made to be worn,
  //       kept, and loved season after season.
  //     </p>
  //     <div className="hero-buttons">
  //       <Link to="/products" className="btn-primary">Shop New In</Link>
  //       <Link to="/products" className="btn-outline">Explore the Edit</Link>
  //     </div>
  //   </div>

  // TODO (Step 3): Build the RIGHT panel (hero-visual)
  //   <div className="hero-visual">
  //     <div className="hero-visual-bg"></div>
  //     <span className="hero-watermark">S</span>
  //     <div className="hero-featured-card">
  //       <div className="hero-featured-swatch"></div>
  //       <div>
  //         <div className="hero-featured-label">Featured</div>
  //         <div className="hero-featured-name">The Tailored Blazer</div>
  //         <div className="hero-featured-price">$248</div>
  //       </div>
  //     </div>
  //   </div>

  return (
    <section className="hero">
      <div className="hero-content">TODO: Build the Hero left panel</div>
      <div className="hero-visual">TODO: Build the Hero right panel</div>
    </section>
  );
}

export default Hero;
