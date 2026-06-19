import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function ProductCard({ product }) {
  const currentPrice = product.salePrice || product.price;
  const isOnSale = product.salePrice !== null;
  const { addToCart } = useCart();

  function handleQuickAdd(e) {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0];
    addToCart(product, defaultSize, 1);
  }

  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <div className="product-image">
        <div
          className="product-image-bg"
          style={{ background: product.tone, color: product.tone + '99' }}
        >
          {product.name[0]}
        </div>
        {isOnSale && <span className="product-badge badge-sale">Sale</span>}
        {!isOnSale && product.isNew && <span className="product-badge badge-new">New</span>}
        <button className="quick-add-btn" onClick={handleQuickAdd}>+</button>
      </div>
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <div className="product-name">{product.name}</div>
        <div className="product-prices">
          <span className="product-price">${currentPrice}</span>
          {isOnSale && <span className="product-original-price">${product.price}</span>}
          <div className="color-dots">
            {product.colors.slice(0, 3).map((color) => (
              <span key={color.name} className="color-dot" style={{ background: color.hex }}></span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
