import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function CartPage() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, clearCart, subtotal } = useCart();

  const freeShipping = subtotal >= 150;
  const shipping = subtotal > 0 && !freeShipping ? 12 : 0;
  const total = subtotal + shipping;

  function handlePlaceOrder() {
    clearCart();
    navigate('/order-confirmed');
  }

  if (cart.length === 0) {
    return (
      <div className="cart-page page-animate">
        <h1 className="cart-page-title">Your bag</h1>
        <div className="empty-cart">
          <i className="ri-shopping-bag-3-line"></i>
          <h2>Your bag is empty</h2>
          <p>Discover pieces worth keeping.</p>
          <Link to="/products" className="btn-primary">Start shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page page-animate">
      <h1 className="cart-page-title">Your bag</h1>
      <div className="cart-layout">
        <div>
          <div className="cart-items">
            {cart.map((item, index) => {
              const price = item.product.salePrice || item.product.price;
              return (
                <div key={index} className="cart-item">
                  <div
                    className="cart-item-image"
                    style={{ background: item.product.tone, color: item.product.tone + '44' }}
                  >
                    {item.product.name[0]}
                  </div>
                  <div className="cart-item-details">
                    <div className="cart-item-header">
                      <div>
                        <div className="cart-item-name">{item.product.name}</div>
                        <div className="cart-item-meta">
                          Size {item.size} &middot; Qty {item.qty}
                        </div>
                      </div>
                      <div className="cart-item-price">${price * item.qty}</div>
                    </div>
                    <div className="cart-item-actions">
                      <div className="cart-qty-control">
                        <button
                          className="cart-qty-btn"
                          onClick={() => updateQuantity(index, item.qty - 1)}
                        >−</button>
                        <span className="cart-qty-value">{item.qty}</span>
                        <button
                          className="cart-qty-btn"
                          onClick={() => updateQuantity(index, item.qty + 1)}
                        >+</button>
                      </div>
                      <button className="remove-btn" onClick={() => removeFromCart(index)}>
                        <i className="ri-delete-bin-line"></i> Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="checkout-section">
            <h2 className="checkout-heading">Checkout</h2>
            <div className="checkout-subtitle">Secure checkout — your details are encrypted.</div>

            <div className="form-label">Contact</div>
            <input className="form-input" placeholder="Email address" />

            <div className="form-label">Shipping address</div>
            <div className="form-row form-row--2">
              <input className="form-input" placeholder="First name" />
              <input className="form-input" placeholder="Last name" />
            </div>
            <input className="form-input" placeholder="Street address" />
            <div className="form-row form-row--3">
              <input className="form-input" placeholder="City" />
              <input className="form-input" placeholder="State" />
              <input className="form-input" placeholder="ZIP" />
            </div>

            <div className="form-label">Payment</div>
            <div className="payment-field">
              <input className="form-input" placeholder="Card number" />
              <i className="ri-bank-card-line"></i>
            </div>
            <div className="form-row form-row--2">
              <input className="form-input" placeholder="MM / YY" />
              <input className="form-input" placeholder="CVC" />
            </div>
          </div>
        </div>

        <div className="order-summary">
          <div className="summary-title">Order summary</div>
          <div className="summary-row"><span>Subtotal</span><span>${subtotal}</span></div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : `$${shipping}`}</span>
          </div>
          {freeShipping && subtotal > 0 && (
            <div className="free-shipping-badge">
              <i className="ri-truck-line"></i> You've unlocked free shipping
            </div>
          )}
          <div className="promo-row">
            <input className="promo-input" placeholder="Promo code" />
            <button className="promo-btn">Apply</button>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <span className="summary-total-price">${total}</span>
          </div>
          <button className="place-order-btn" onClick={handlePlaceOrder}>Place Order</button>
          <div className="secure-badge">
            <i className="ri-lock-2-line"></i> Encrypted & secure payment
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
