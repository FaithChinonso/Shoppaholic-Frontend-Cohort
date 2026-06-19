import { useNavigate } from 'react-router-dom';
import Hero from './Hero';
import CategoryCard from './CategoryCard';
import ProductGrid from './ProductGrid';
import ValueProps from './ValueProps';
import { useProducts } from '../hooks/useProducts';

const categories = [
  { name: 'Women', gradient: 'radial-gradient(120% 100% at 30% 20%, #F6DACF, #D7DCC4)' },
  { name: 'Men', gradient: 'radial-gradient(120% 100% at 70% 20%, #8A8F6B, #565E36)' },
  { name: 'Accessories', gradient: 'radial-gradient(120% 100% at 40% 30%, #C9B79A, #3A3F24)' },
];

function HomePage() {
  const navigate = useNavigate();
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

  const countByCategory = (cat) => products.filter((p) => p.category === cat).length;
  const newArrivals = products.slice(0, 8);

  return (
    <div className="page-animate">
      <Hero />

      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Shop by category</h2>
          <button className="section-link" onClick={() => navigate('/products')}>
            View everything <i className="ri-arrow-right-line"></i>
          </button>
        </div>
        <div className="categories-grid">
          {categories.map((cat) => (
            <CategoryCard
              key={cat.name}
              name={cat.name}
              gradient={cat.gradient}
              count={countByCategory(cat.name)}
              onClick={() => navigate('/products')}
            />
          ))}
        </div>
      </section>

      <section className="section section--arrivals">
        <div className="section-header">
          <div>
            <span className="section-label">Just in</span>
            <h2 className="section-title">New arrivals</h2>
          </div>
          <button className="section-link" onClick={() => navigate('/products')}>
            Shop all <i className="ri-arrow-right-line"></i>
          </button>
        </div>
        <ProductGrid products={newArrivals} columns={4} />
      </section>

      <section className="editorial-band">
        <div className="editorial-inner">
          <div>
            <span className="editorial-label">Our promise</span>
            <p className="editorial-quote">
              &ldquo;Fewer, better things — cut from natural fibres and built to outlast the season.&rdquo;
            </p>
            <div className="editorial-stats">
              <div><div className="stat-value">100%</div><div className="stat-label">Traceable fibres</div></div>
              <div><div className="stat-value">30-day</div><div className="stat-label">Easy returns</div></div>
              <div><div className="stat-value">Carbon</div><div className="stat-label">Neutral delivery</div></div>
            </div>
          </div>
          <div className="editorial-visual"><span className="editorial-watermark">h</span></div>
        </div>
      </section>

      <ValueProps />
    </div>
  );
}

export default HomePage;
