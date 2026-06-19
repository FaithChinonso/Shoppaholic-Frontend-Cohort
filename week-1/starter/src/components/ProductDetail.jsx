/**
 * ProductDetail Component
 *
 * The individual product page with:
 *  - Image gallery (thumbnails + main image)
 *  - Product info (name, price, description)
 *  - Color swatch selection
 *  - Size selection
 *  - Quantity control
 *  - Add to Bag button
 *  - Product facts
 *  - Related products
 *
 * LEARNING GOALS:
 *  - useParams from react-router to get URL parameters
 *  - Array.find() to locate a specific item
 *  - MULTIPLE useState hooks in one component
 *  - Event handlers that UPDATE state
 *  - Computed values from state
 *
 * DATA: Import { products } from '../data/products'
 */

import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
// TODO (Step 1): Import { products } from '../data/products';

function ProductDetail() {
  const { id } = useParams();  // Gets the :id from the URL /products/:id
  const navigate = useNavigate();

  // TODO (Step 2): Find the product from the products array
  //   const product = products.find(p => p.id === id);
  //
  //   WHAT IS .find()?
  //   - Array.find() returns the FIRST item that matches the condition
  //   - If no match, it returns undefined

  // TODO (Step 3): Handle "not found" case
  //   if (!product) {
  //     return <div style={{ padding: '100px', textAlign: 'center' }}>Product not found</div>;
  //   }

  // TODO (Step 4): Create state for user selections
  //   const [selectedColor, setSelectedColor] = useState(0);    // index of selected color
  //   const [selectedSize, setSelectedSize] = useState(null);    // selected size string
  //   const [quantity, setQuantity] = useState(1);               // quantity number
  //
  //   NOTE: You can have MULTIPLE useState calls in one component!
  //   Each manages its own independent piece of state.

  // TODO (Step 5): Create computed values
  //   const currentPrice = product.salePrice || product.price;
  //   const isOnSale = product.salePrice !== null;
  //   const relatedProducts = products
  //     .filter(p => p.category === product.category && p.id !== product.id)
  //     .slice(0, 4);

  // TODO (Step 6): Return the detail layout
  //   <div className="product-detail page-animate">
  //
  //     {/* Back button */}
  //     <button className="back-btn" onClick={() => navigate(-1)}>
  //       <i className="ri-arrow-left-line"></i> Back
  //     </button>
  //
  //     <div className="detail-grid">
  //       {/* LEFT: Images */}
  //       <div className="detail-images">
  //         <div className="detail-thumbs">
  //           {[0, 1, 2, 3].map(i => (
  //             <div
  //               key={i}
  //               className={`detail-thumb ${i === 0 ? 'active' : ''}`}
  //               style={{
  //                 background: `linear-gradient(${135 + i * 30}deg, ${product.tone}, #FBFAF5)`
  //               }}
  //             ></div>
  //           ))}
  //         </div>
  //         <div className="detail-hero">
  //           <div
  //             className="detail-hero-bg"
  //             style={{ background: product.tone, color: product.tone + '44' }}
  //           >
  //             {product.name[0]}
  //           </div>
  //           {isOnSale && <span className="product-badge badge-sale">Sale</span>}
  //           {!isOnSale && product.isNew && <span className="product-badge badge-new">New</span>}
  //         </div>
  //       </div>
  //
  //       {/* RIGHT: Product Info */}
  //       <div className="detail-info">
  //         <div className="detail-category">{product.category}</div>
  //         <h1 className="detail-name">{product.name}</h1>
  //         <div className="detail-type">{product.type}</div>
  //
  //         <div className="detail-price-row">
  //           <span className="detail-price">${currentPrice}</span>
  //           {isOnSale && <span className="detail-original-price">${product.price}</span>}
  //           <span className="stars">
  //             <i className="ri-star-fill"></i>
  //             <i className="ri-star-fill"></i>
  //             <i className="ri-star-fill"></i>
  //             <i className="ri-star-fill"></i>
  //             <i className="ri-star-half-fill"></i>
  //             <span className="stars-count">(126)</span>
  //           </span>
  //         </div>
  //
  //         <p className="detail-description">{product.description}</p>
  //
  //         {/* Color swatches */}
  //         <div>
  //           <div className="detail-option-label">
  //             Colour — <span className="detail-option-value">
  //               {product.colors[selectedColor].name}
  //             </span>
  //           </div>
  //           <div className="color-swatches">
  //             {product.colors.map((color, index) => (
  //               <button
  //                 key={color.name}
  //                 className={`color-swatch ${selectedColor === index ? 'active' : ''}`}
  //                 style={{ background: color.hex }}
  //                 onClick={() => setSelectedColor(index)}   ← Updates state on click!
  //               ></button>
  //             ))}
  //           </div>
  //         </div>
  //
  //         {/* Size buttons */}
  //         <div>
  //           <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
  //             <span className="detail-option-label">Size</span>
  //             <span style={{ fontSize: '12px', color: '#E8654A', fontWeight: 600 }}>Size guide</span>
  //           </div>
  //           <div className="size-options">
  //             {product.sizes.map(size => (
  //               <button
  //                 key={size}
  //                 className={`size-btn ${selectedSize === size ? 'active' : ''}`}
  //                 onClick={() => setSelectedSize(size)}
  //               >
  //                 {size}
  //               </button>
  //             ))}
  //           </div>
  //         </div>
  //
  //         {/* Quantity + Add to Bag */}
  //         <div className="add-to-bag-row">
  //           <div className="qty-control">
  //             <button className="qty-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
  //               −
  //             </button>
  //             <span className="qty-value">{quantity}</span>
  //             <button className="qty-btn" onClick={() => setQuantity(quantity + 1)}>
  //               +
  //             </button>
  //           </div>
  //           <button className="add-to-bag">Add to Bag — ${currentPrice}</button>
  //           <button className="wishlist-btn"><i className="ri-heart-3-line"></i></button>
  //         </div>
  //
  //         {/* Facts */}
  //         <div className="detail-facts">
  //           <div className="detail-fact">
  //             <i className="ri-ruler-line"></i>
  //             <div>
  //               <div className="detail-fact-title">Fit & fabric</div>
  //               <div className="detail-fact-body">True to size. {product.type}.</div>
  //             </div>
  //           </div>
  //           <div className="detail-fact">
  //             <i className="ri-truck-line"></i>
  //             <div>
  //               <div className="detail-fact-title">Free shipping over $150</div>
  //               <div className="detail-fact-body">Carbon-neutral delivery in 2–4 business days.</div>
  //             </div>
  //           </div>
  //           <div className="detail-fact">
  //             <i className="ri-recycle-line"></i>
  //             <div>
  //               <div className="detail-fact-title">30-day returns</div>
  //               <div className="detail-fact-body">Free returns and exchanges, always.</div>
  //             </div>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //
  //     {/* Related Products */}
  //     <div className="related-section">
  //       <h2 className="related-title">You may also like</h2>
  //       <ProductGrid products={relatedProducts} columns={4} />
  //     </div>
  //   </div>

  return (
    <div className="product-detail page-animate">
      <p style={{ padding: '100px', textAlign: 'center', fontSize: '20px' }}>
        TODO: Build the ProductDetail page<br />
        <small>Product ID from URL: {id}</small>
      </p>
    </div>
  );
}

export default ProductDetail;
