/**
 * CategoryCard Component
 *
 * A clickable card showing a product category with a gradient
 * background and an overlay displaying the category name and count.
 *
 * LEARNING GOALS:
 *  - Receiving and using PROPS
 *  - Props destructuring
 *  - Dynamic inline styles
 *  - Passing click handlers as props
 *
 * PROPS:
 *  - name: string (e.g., "Women")
 *  - gradient: string (CSS gradient for the background)
 *  - count: number (how many products in this category)
 *  - onClick: function (called when the card is clicked)
 *
 * CSS CLASSES: "category-card", "category-card-bg",
 *   "category-card-content", "category-card-name", "category-card-count"
 */

// TODO (Step 1): Add props to the function parameter
//   You can destructure them: function CategoryCard({ name, gradient, count, onClick })
//   OR use: function CategoryCard(props) and access props.name, etc.

// TODO (Step 2): Return a clickable <div> with:
//   - className="category-card"
//   - onClick={onClick}
//
//   Inside it:
//   - A background div: <div className="category-card-bg" style={{ background: gradient }}></div>
//     NOTE: In JSX, inline styles use double curly braces {{ }} and camelCase properties
//
//   - A content overlay:
//     <div className="category-card-content">
//       <div className="category-card-name">{name}</div>
//       <div className="category-card-count">{count} pieces</div>
//     </div>
//
//   HINT: {name} is a JSX expression that displays the value of the name prop

function CategoryCard() {
  return <div className="category-card">TODO: Build CategoryCard with props</div>;
}

export default CategoryCard;
