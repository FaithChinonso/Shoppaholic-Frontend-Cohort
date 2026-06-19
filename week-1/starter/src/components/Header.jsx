/**
 * Header Component
 *
 * The sticky navigation bar with:
 *  - Logo ("shopper" in dark + "holic" in coral italic)
 *  - Navigation links (New In, Women, Men, Accessories, Footwear)
 *  - Search bar
 *  - Icon buttons (wishlist, account, cart)
 *
 * LEARNING GOALS:
 *  - Using Link from react-router-dom for navigation
 *  - Rendering a list of items with .map()
 *  - Using the key prop for list items
 *  - Nesting multiple elements in JSX
 *
 * CSS CLASSES: "header", "header-inner", "logo", "logo-dark",
 *   "logo-accent", "nav", "nav-link", "search-bar",
 *   "header-icons", "icon-btn"
 */

import { Link } from 'react-router-dom';

// Navigation items — use this array to render the nav links
const navItems = [
  { label: 'New In', path: '/products' },
  { label: 'Women', path: '/products?cat=Women' },
  { label: 'Men', path: '/products?cat=Men' },
  { label: 'Accessories', path: '/products?cat=Accessories' },
  { label: 'Footwear', path: '/products?cat=Footwear' },
];

function Header() {
  // TODO (Step 1): Return a <header> element with className="header"
  //   Inside it, add a <div> with className="header-inner"

  // TODO (Step 2): Add the logo inside header-inner
  //   Use a <Link to="/"> wrapping a <span className="logo">
  //   Inside the logo span, add:
  //     <span className="logo-dark">shopper</span>
  //     <span className="logo-accent">holic</span>

  // TODO (Step 3): Add a <nav className="nav"> element
  //   Use navItems.map() to render a <Link> for each item
  //   Each Link should have:
  //     - key={item.label}  (required for lists!)
  //     - to={item.path}
  //     - className="nav-link"
  //     - The item's label as text content
  //
  //   HINT: {navItems.map((item) => ( <Link key={...} ... /> ))}

  // TODO (Step 4): Add the search bar
  //   <div className="search-bar">
  //     <i className="ri-search-line"></i>
  //     <input placeholder="Search the collection" />
  //   </div>

  // TODO (Step 5): Add the icon buttons
  //   <div className="header-icons">
  //     <button className="icon-btn"><i className="ri-heart-3-line"></i></button>
  //     <button className="icon-btn"><i className="ri-user-3-line"></i></button>
  //     <Link to="/products" className="icon-btn">
  //       <i className="ri-shopping-bag-3-line"></i>
  //     </Link>
  //   </div>

  return (
    <header className="header">
      <div className="header-inner">
        TODO: Build the Header
      </div>
    </header>
  );
}

export default Header;
