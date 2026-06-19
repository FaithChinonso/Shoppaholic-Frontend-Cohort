import { Link } from 'react-router-dom';
// TODO: Import useCart from the cart context
//   import { useCart } from '../context/CartContext';

const navItems = [
  { label: 'New In', path: '/products' },
  { label: 'Women', path: '/products?cat=Women' },
  { label: 'Men', path: '/products?cat=Men' },
  { label: 'Accessories', path: '/products?cat=Accessories' },
  { label: 'Footwear', path: '/products?cat=Footwear' },
];

function Header() {
  // TODO: Get cartCount from the cart context
  //   const { cartCount } = useCart();

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo">
          <span className="logo-dark">shopper</span>
          <span className="logo-accent">holic</span>
        </Link>

        <nav className="nav">
          {navItems.map((item) => (
            <Link key={item.label} to={item.path} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="search-bar">
          <i className="ri-search-line"></i>
          <input placeholder="Search the collection" />
        </div>

        <div className="header-icons">
          <button className="icon-btn"><i className="ri-heart-3-line"></i></button>
          <button className="icon-btn"><i className="ri-user-3-line"></i></button>
          <Link to="/cart" className="icon-btn">
            <i className="ri-shopping-bag-3-line"></i>
            {/* TODO: Show cart badge when cartCount > 0 */}
            {/* {cartCount > 0 && <span className="cart-badge">{cartCount}</span>} */}
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
