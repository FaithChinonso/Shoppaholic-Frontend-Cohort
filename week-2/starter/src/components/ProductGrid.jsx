import ProductCard from './ProductCard';

function ProductGrid({ products, columns = 4 }) {
  return (
    <div className={`products-grid products-grid--${columns}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductGrid;
