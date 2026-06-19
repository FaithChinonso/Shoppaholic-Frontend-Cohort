/**
 * ProductCard Component
 *
 * Displays a single product with image placeholder, badge,
 * name, price, and color dots.
 *
 * LEARNING GOALS:
 *  - CONDITIONAL RENDERING (show badge only if product is new or on sale)
 *  - Ternary operators in JSX
 *  - Rendering lists (color dots)
 *  - Using Link for navigation
 *  - Working with complex props (product object)
 *
 * PROPS:
 *  - product: object with { id, name, category, price, salePrice, isNew, tone, colors }
 *
 * CSS CLASSES: "product-card", "product-image", "product-image-bg",
 *   "product-badge", "badge-sale", "badge-new", "quick-add-btn",
 *   "product-info", "product-category", "product-name",
 *   "product-prices", "product-price", "product-original-price",
 *   "color-dots", "color-dot"
 */

import { Link } from 'react-router-dom';

function ProductCard({ product }) {
  // These are given to you — they figure out the display price and badge
  const currentPrice = product.salePrice || product.price;
  const isOnSale = product.salePrice !== null;

  // TODO (Step 1): Return a <Link> with:
  //   - to={`/products/${product.id}`}   (template literal for dynamic URL)
  //   - className="product-card"

  // TODO (Step 2): Add the product image area
  //   <div className="product-image">
  //     <div
  //       className="product-image-bg"
  //       style={{ background: product.tone, color: product.tone + '99' }}
  //     >
  //       {product.name[0]}    ← This shows the first letter as a watermark
  //     </div>
  //
  //     <!-- Badge goes here (Step 3) -->
  //     <button className="quick-add-btn">+</button>
  //   </div>

  // TODO (Step 3): Add CONDITIONAL badge rendering
  //   Show a badge ONLY if the product is on sale OR is new
  //
  //   Option A — using && operator:
  //     {isOnSale && <span className="product-badge badge-sale">Sale</span>}
  //     {!isOnSale && product.isNew && <span className="product-badge badge-new">New</span>}
  //
  //   Option B — using ternary:
  //     {isOnSale ? <span className="...">Sale</span>
  //      : product.isNew ? <span className="...">New</span>
  //      : null}

  // TODO (Step 4): Add product info below the image
  //   <div className="product-info">
  //     <div className="product-category">{product.category}</div>
  //     <div className="product-name">{product.name}</div>
  //     <div className="product-prices">
  //       <span className="product-price">${currentPrice}</span>
  //
  //       {/* Show original price only if on sale */}
  //       {isOnSale && (
  //         <span className="product-original-price">${product.price}</span>
  //       )}
  //
  //       {/* Color dots */}
  //       <div className="color-dots">
  //         {product.colors.slice(0, 3).map((color) => (
  //           <span
  //             key={color.name}
  //             className="color-dot"
  //             style={{ background: color.hex }}
  //           ></span>
  //         ))}
  //       </div>
  //     </div>
  //   </div>

  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <div className="product-image">
        <div className="product-image-bg" style={{ background: '#ddd' }}>
          ?
        </div>
      </div>
      <div className="product-info">
        <div className="product-name">TODO: Build ProductCard</div>
      </div>
    </Link>
  );
}

export default ProductCard;
