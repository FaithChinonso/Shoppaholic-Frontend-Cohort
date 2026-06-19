import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProductGrid from './ProductGrid';
import { useProduct } from '../hooks/useProduct';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, loading, error } = useProduct(id);
  const { products } = useProducts();
  const { addToCart } = useCart();

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);

  if (loading) {
    return <div className="loading-spinner"><div className="spinner"></div></div>;
  }

  if (error || !product) {
    return (
      <div className="error-state">
        <i className="ri-error-warning-line"></i>
        <h2>Product not found</h2>
        <p>{error || 'This product doesn\'t exist.'}</p>
        <button onClick={() => navigate('/products')}>Back to shop</button>
      </div>
    );
  }

  const currentPrice = product.salePrice || product.price;
  const isOnSale = product.salePrice !== null;
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  function handleAddToBag() {
    if (!selectedSize && product.sizes.length > 1 && product.sizes[0] !== 'One Size') {
      return;
    }
    const size = selectedSize || product.sizes[0];
    addToCart(product, size, quantity);
  }

  return (
    <div className="product-detail page-animate">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <i className="ri-arrow-left-line"></i> Back
      </button>

      <div className="detail-grid">
        <div className="detail-images">
          <div className="detail-thumbs">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`detail-thumb ${i === 0 ? 'active' : ''}`}
                style={{
                  background: `linear-gradient(${135 + i * 30}deg, ${product.tone}, #FBFAF5)`,
                }}
              ></div>
            ))}
          </div>
          <div className="detail-hero">
            <div
              className="detail-hero-bg"
              style={{ background: product.tone, color: product.tone + '44' }}
            >
              {product.name[0]}
            </div>
            {isOnSale && <span className="product-badge badge-sale">Sale</span>}
            {!isOnSale && product.isNew && <span className="product-badge badge-new">New</span>}
          </div>
        </div>

        <div className="detail-info">
          <div className="detail-category">{product.category}</div>
          <h1 className="detail-name">{product.name}</h1>
          <div className="detail-type">{product.type}</div>

          <div className="detail-price-row">
            <span className="detail-price">${currentPrice}</span>
            {isOnSale && <span className="detail-original-price">${product.price}</span>}
            <span className="stars">
              <i className="ri-star-fill"></i>
              <i className="ri-star-fill"></i>
              <i className="ri-star-fill"></i>
              <i className="ri-star-fill"></i>
              <i className="ri-star-half-fill"></i>
              <span className="stars-count">(126)</span>
            </span>
          </div>

          <p className="detail-description">{product.description}</p>

          <div>
            <div className="detail-option-label">
              Colour — <span className="detail-option-value">{product.colors[selectedColor].name}</span>
            </div>
            <div className="color-swatches">
              {product.colors.map((color, index) => (
                <button
                  key={color.name}
                  className={`color-swatch ${selectedColor === index ? 'active' : ''}`}
                  style={{ background: color.hex }}
                  onClick={() => setSelectedColor(index)}
                ></button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span className="detail-option-label">Size</span>
              <span style={{ fontSize: '12px', color: '#E8654A', fontWeight: 600, cursor: 'pointer' }}>Size guide</span>
            </div>
            <div className="size-options">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="add-to-bag-row">
            <div className="qty-control">
              <button className="qty-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
              <span className="qty-value">{quantity}</span>
              <button className="qty-btn" onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
            <button className="add-to-bag" onClick={handleAddToBag}>
              Add to Bag — ${currentPrice}
            </button>
            <button className="wishlist-btn"><i className="ri-heart-3-line"></i></button>
          </div>

          <div className="detail-facts">
            <div className="detail-fact">
              <i className="ri-ruler-line"></i>
              <div>
                <div className="detail-fact-title">Fit & fabric</div>
                <div className="detail-fact-body">True to size. {product.type}.</div>
              </div>
            </div>
            <div className="detail-fact">
              <i className="ri-truck-line"></i>
              <div>
                <div className="detail-fact-title">Free shipping over $150</div>
                <div className="detail-fact-body">Carbon-neutral delivery in 2–4 business days.</div>
              </div>
            </div>
            <div className="detail-fact">
              <i className="ri-recycle-line"></i>
              <div>
                <div className="detail-fact-title">30-day returns</div>
                <div className="detail-fact-body">Free returns and exchanges, always.</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="related-section">
          <h2 className="related-title">You may also like</h2>
          <ProductGrid products={relatedProducts} columns={4} />
        </div>
      )}
    </div>
  );
}

export default ProductDetail;
