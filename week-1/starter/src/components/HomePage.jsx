/**
 * HomePage Component
 *
 * The main landing page that COMPOSES multiple components together:
 *  - Hero section
 *  - Categories section (3 category cards)
 *  - New Arrivals section (product grid)
 *  - Editorial band
 *  - Value propositions
 *
 * LEARNING GOALS:
 *  - COMPONENT COMPOSITION (using components inside other components)
 *  - Importing and combining multiple components
 *  - Passing DATA as props to child components
 *  - Array methods (.filter, .slice) to prepare data
 *
 * DATA: Import { products, categories } from '../data/products'
 */

// TODO (Step 1): Import the components you've built:
//   import Hero from './Hero';
//   import CategoryCard from './CategoryCard';
//   import ProductGrid from './ProductGrid';
//   import ValueProps from './ValueProps';

// TODO (Step 2): Import the data:
//   import { products, categories } from '../data/products';

import { useNavigate } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate();

  // TODO (Step 3): Create a helper to count products per category
  //   const countByCategory = (cat) => products.filter(p => p.category === cat).length;
  //   HINT: .filter() creates a new array with items that match a condition
  //         .length gives you the count

  // TODO (Step 4): Get the first 8 products for the "New Arrivals" section
  //   const newArrivals = products.slice(0, 8);
  //   HINT: .slice(start, end) returns a portion of an array

  // TODO (Step 5): Return the page layout with:
  //   <div className="page-animate">
  //
  //     <Hero />     ← Just use the component like an HTML tag!
  //
  //     {/* Categories Section */}
  //     <section className="section">
  //       <div className="section-header">
  //         <h2 className="section-title">Shop by category</h2>
  //         <button className="section-link" onClick={() => navigate('/products')}>
  //           View everything <i className="ri-arrow-right-line"></i>
  //         </button>
  //       </div>
  //       <div className="categories-grid">
  //         {categories.map((cat) => (
  //           <CategoryCard
  //             key={cat.name}
  //             name={cat.name}
  //             gradient={cat.gradient}
  //             count={countByCategory(cat.name)}
  //             onClick={() => navigate('/products')}
  //           />
  //         ))}
  //       </div>
  //     </section>
  //
  //     {/* New Arrivals Section */}
  //     <section className="section section--arrivals">
  //       <div className="section-header">
  //         <div>
  //           <span className="section-label">Just in</span>
  //           <h2 className="section-title">New arrivals</h2>
  //         </div>
  //         <button className="section-link" onClick={() => navigate('/products')}>
  //           Shop all <i className="ri-arrow-right-line"></i>
  //         </button>
  //       </div>
  //       <ProductGrid products={newArrivals} columns={4} />
  //     </section>
  //
  //     {/* Editorial Band */}
  //     <section className="editorial-band">
  //       <div className="editorial-inner">
  //         <div>
  //           <span className="editorial-label">Our promise</span>
  //           <p className="editorial-quote">
  //             "Fewer, better things — cut from natural fibres and built
  //             to outlast the season."
  //           </p>
  //           <div className="editorial-stats">
  //             <div>
  //               <div className="stat-value">100%</div>
  //               <div className="stat-label">Traceable fibres</div>
  //             </div>
  //             <div>
  //               <div className="stat-value">30-day</div>
  //               <div className="stat-label">Easy returns</div>
  //             </div>
  //             <div>
  //               <div className="stat-value">Carbon</div>
  //               <div className="stat-label">Neutral delivery</div>
  //             </div>
  //           </div>
  //         </div>
  //         <div className="editorial-visual">
  //           <span className="editorial-watermark">h</span>
  //         </div>
  //       </div>
  //     </section>
  //
  //     <ValueProps />
  //   </div>

  return (
    <div className="page-animate">
      <p style={{ padding: '100px', textAlign: 'center', fontSize: '20px' }}>
        TODO: Compose all homepage sections together
      </p>
    </div>
  );
}

export default HomePage;
