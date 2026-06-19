function CategoryCard({ name, gradient, count, onClick }) {
  return (
    <div className="category-card" onClick={onClick}>
      <div className="category-card-bg" style={{ background: gradient }}></div>
      <div className="category-card-content">
        <div className="category-card-name">{name}</div>
        <div className="category-card-count">{count} pieces</div>
      </div>
    </div>
  );
}

export default CategoryCard;
