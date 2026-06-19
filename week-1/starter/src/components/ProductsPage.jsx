/**
 * ProductsPage Component
 *
 * The product listing page with:
 *  - Breadcrumb navigation
 *  - Page title with product count
 *  - Category filter sidebar
 *  - Product grid (3 columns)
 *
 * LEARNING GOALS:
 *  - useState hook for managing active category
 *  - Filtering arrays based on state
 *  - Conditional CSS classes (active filter)
 *  - Combining state + rendering
 *
 * DATA: Import { products } from '../data/products'
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
// TODO (Step 1): Import ProductGrid from './ProductGrid';
// TODO (Step 2): Import { products } from '../data/products';

const categoryList = ['All', 'Women', 'Men', 'Accessories', 'Footwear'];

function ProductsPage() {
  // TODO (Step 3): Create state for the active category filter
  //   const [activeCategory, setActiveCategory] = useState('All');
  //
  //   WHAT IS useState?
  //   - useState is a React "hook" that lets you add state to components
  //   - It returns an array with two items: [currentValue, setterFunction]
  //   - We use array destructuring to name them
  //   - 'All' is the INITIAL value

  // TODO (Step 4): Filter the products based on activeCategory
  //   const filtered = activeCategory === 'All'
  //     ? products
  //     : products.filter(p => p.category === activeCategory);
  //
  //   HINT: When activeCategory is 'All', show everything.
  //         Otherwise, filter to only matching products.

  // TODO (Step 5): Create a helper to count products per category
  //   const countByCategory = (cat) =>
  //     cat === 'All' ? products.length : products.filter(p => p.category === cat).length;

  // TODO (Step 6): Return the page layout:
  //   <div className="products-page page-animate">
  //     {/* Breadcrumb */}
  //     <div className="breadcrumb">
  //       <Link to="/">Home</Link> &nbsp;/&nbsp;
  //       <span className="breadcrumb-current">{activeCategory === 'All' ? 'All Pieces' : activeCategory}</span>
  //     </div>
  //
  //     {/* Page header */}
  //     <div className="page-header">
  //       <div>
  //         <h1 className="page-title">{activeCategory === 'All' ? 'All Pieces' : activeCategory}</h1>
  //         <div className="page-count">{filtered.length} pieces</div>
  //       </div>
  //       <div className="sort-control">
  //         <span>Sort</span>
  //         <select>
  //           <option>Featured</option>
  //           <option>Newest</option>
  //           <option>Price: Low to High</option>
  //           <option>Price: High to Low</option>
  //         </select>
  //       </div>
  //     </div>
  //
  //     {/* Two-column layout */}
  //     <div className="products-layout">
  //       {/* Sidebar filters */}
  //       <aside className="filters-sidebar">
  //         <div className="filters-header">
  //           <span className="filters-title">Filters</span>
  //           <button className="filters-clear" onClick={() => setActiveCategory('All')}>
  //             Clear all
  //           </button>
  //         </div>
  //         <div className="filter-group">
  //           <div className="filter-label">Category</div>
  //           <div className="filter-options">
  //             {categoryList.map((cat) => (
  //               <button
  //                 key={cat}
  //                 className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
  //                 onClick={() => setActiveCategory(cat)}
  //               >
  //                 <span>{cat}</span>
  //                 <span className="filter-count">{countByCategory(cat)}</span>
  //               </button>
  //             ))}
  //           </div>
  //         </div>
  //       </aside>
  //
  //       {/* Product grid */}
  //       <ProductGrid products={filtered} columns={3} />
  //     </div>
  //   </div>

  return (
    <div className="products-page page-animate">
      <p style={{ padding: '100px', textAlign: 'center', fontSize: '20px' }}>
        TODO: Build the ProductsPage with category filters and product grid
      </p>
    </div>
  );
}

export default ProductsPage;
