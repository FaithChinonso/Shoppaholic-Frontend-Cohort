import { Routes, Route } from 'react-router-dom';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import ProductsPage from './components/ProductsPage';
import ProductDetail from './components/ProductDetail';
import CartPage from './components/CartPage';
import OrderConfirmation from './components/OrderConfirmation';
import Toast from './components/Toast';

// TODO: Once you build CartContext, wrap this entire return with <CartProvider>
//   import { CartProvider } from './context/CartContext';

function App() {
  return (
    // TODO: Wrap with <CartProvider> here
    <div className="app">
      <AnnouncementBar />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/order-confirmed" element={<OrderConfirmation />} />
        </Routes>
      </main>
      <Footer />
      <Toast />
    </div>
    // TODO: Close </CartProvider> here
  );
}

export default App;
