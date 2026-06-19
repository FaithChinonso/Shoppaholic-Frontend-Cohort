import { useCart } from '../context/CartContext';

function Toast() {
  const { toast } = useCart();

  if (!toast) return null;

  return (
    <div className="toast">
      <i className="ri-checkbox-circle-fill"></i>
      {toast}
    </div>
  );
}

export default Toast;
