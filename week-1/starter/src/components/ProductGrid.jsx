/**
 * ProductGrid Component
 *
 * Renders a grid of ProductCard components.
 *
 * LEARNING GOALS:
 *  - Rendering a list of components using .map()
 *  - Passing props from parent to child
 *  - Using the key prop correctly
 *  - Dynamic className
 *
 * PROPS:
 *  - products: array of product objects
 *  - columns: number (3 or 4) — controls the grid layout
 *
 * CSS CLASSES: "products-grid", "products-grid--4", "products-grid--3"
 */

import ProductCard from './ProductCard';

function ProductGrid({ products, columns = 4 }) {
  // TODO (Step 1): Return a <div> with dynamic className
  //   className={`products-grid products-grid--${columns}`}
  //
  //   HINT: Template literals let us insert variables into strings
  //   The backtick `` syntax with ${} is called a template literal

  // TODO (Step 2): Inside the div, use products.map() to render a ProductCard for each product
  //   {products.map((product) => (
  //     <ProductCard key={product.id} product={product} />
  //   ))}
  //
  //   IMPORTANT: The key prop must be unique for each item.
  //   React uses keys to efficiently update the DOM.
  //   We use product.id because it's unique.

  return (
    <div className={`products-grid products-grid--${columns}`}>
      {/* TODO: Map over products array and render ProductCard for each */}
      <p>TODO: Render product cards here</p>
    </div>
  );
}

export default ProductGrid;
