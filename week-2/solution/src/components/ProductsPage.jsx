import { useState } from 'react';
import { Link } from 'react-router-dom';
import ProductGrid from './ProductGrid';
import { useProducts } from '../hooks/useProducts';

const categoryList = ['All', 'Women', 'Men', 'Accessories', 'Footwear'];

function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { products, loading, error } = useProducts();

  if (loading) {
    return <div className="loading-spinner"><div className="spinner"></div></div>;
  }

  if (error) {
    return (
      <div className="error-state">
        <i className="ri-error-warning-line"></i>
        <h2>Something went wrong</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Try again</button>
      </div>
    );
  }

  const filtered = activeCategory === 'All'
    ? products
    : products.filter((p) => p.category === activeCategory);

  const countByCategory = (cat) =>
    cat === 'All' ? products.length : products.filter((p) => p.category === cat).length;

  return (
    <div className="products-page page-animate">
      <div className="breadcrumb">
        <Link to="/">Home</Link> &nbsp;/&nbsp;{' '}
        <span className="breadcrumb-current">
          {activeCategory === 'All' ? 'All Pieces' : activeCategory}
        </span>
      </div>

      <div className="page-header">
        <div>
          <h1 className="page-title">
            {activeCategory === 'All' ? 'All Pieces' : activeCategory}
          </h1>
          <div className="page-count">{filtered.length} pieces</div>
        </div>
        <div className="sort-control">
          <span>Sort</span>
          <select>
            <option>Featured</option>
            <option>Newest</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="products-layout">
        <aside className="filters-sidebar">
          <div className="filters-header">
            <span className="filters-title">Filters</span>
            <button className="filters-clear" onClick={() => setActiveCategory('All')}>Clear all</button>
          </div>
          <div className="filter-group">
            <div className="filter-label">Category</div>
            <div className="filter-options">
              {categoryList.map((cat) => (
                <button
                  key={cat}
                  className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  <span>{cat}</span>
                  <span className="filter-count">{countByCategory(cat)}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        <ProductGrid products={filtered} columns={3} />
      </div>
    </div>
  );
}

export default ProductsPage;
