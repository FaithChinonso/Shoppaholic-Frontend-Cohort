/**
 * ProductDetail — WEEK 2 REFACTOR
 *
 * Changes from Week 1:
 *  1. Use useProduct(id) hook instead of static data
 *  2. Use useCart context for addToCart
 *  3. Handle loading/error states
 */

import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProductGrid from './ProductGrid';

// TODO (Step 1): Import the hooks
//   import { useProduct } from '../hooks/useProduct';
//   import { useProducts } from '../hooks/useProducts';
//   import { useCart } from '../context/CartContext';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // TODO (Step 2): Use the hooks
  //   const { product, loading, error } = useProduct(id);
  //   const { products } = useProducts();  // for related products
  //   const { addToCart } = useCart();

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);

  // TODO (Step 3): Handle loading
  //   if (loading) return <div className="loading-spinner"><div className="spinner"></div></div>;

  // TODO (Step 4): Handle error or no product
  //   if (error || !product) return (
  //     <div className="error-state">
  //       <i className="ri-error-warning-line"></i>
  //       <h2>Product not found</h2>
  //       <button onClick={() => navigate('/products')}>Back to shop</button>
  //     </div>
  //   );

  // Placeholder — remove once you implement the hooks
  const product = null;
  if (!product) {
    return (
      <div style={{ padding: '100px', textAlign: 'center' }}>
        <p>TODO: Use useProduct hook to fetch product data</p>
        <p><small>Product ID: {id}</small></p>
      </div>
    );
  }

  const currentPrice = product.salePrice || product.price;
  const isOnSale = product.salePrice !== null;

  // TODO (Step 5): Get related products from the useProducts hook
  //   const relatedProducts = products
  //     .filter(p => p.category === product.category && p.id !== product.id)
  //     .slice(0, 4);

  // TODO (Step 6): Wire up the Add to Bag button
  //   function handleAddToBag() {
  //     if (!selectedSize && product.sizes.length > 1 && product.sizes[0] !== 'One Size') {
  //       return;  // or show a toast asking to select a size
  //     }
  //     const size = selectedSize || product.sizes[0];
  //     addToCart(product, size, quantity);
  //   }

  return (
    <div className="product-detail page-animate">
      {/* ... same JSX as Week 1 but with handleAddToBag on the button */}
    </div>
  );
}

export default ProductDetail;
