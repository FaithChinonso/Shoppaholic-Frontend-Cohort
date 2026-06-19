import { Link } from 'react-router-dom';
import { useMemo } from 'react';

function OrderConfirmation() {
  const orderNo = useMemo(() => 'WK-' + Math.floor(100000 + Math.random() * 900000), []);

  return (
    <div className="order-confirmation page-animate">
      <div className="confirm-icon"><i className="ri-check-line"></i></div>
      <h1 className="confirm-title">Thank you for your order</h1>
      <p className="confirm-text">
        A confirmation is on its way to your inbox. Your pieces will be carefully
        wrapped and dispatched within two business days.
      </p>
      <div className="order-number-box">
        <span className="order-number-label">Order number</span>
        <span className="order-number-value">{orderNo}</span>
      </div>
      <div>
        <Link to="/products" className="btn-primary">Continue shopping</Link>
      </div>
    </div>
  );
}

export default OrderConfirmation;
