import React, { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navabar';
import Home from './pages/Home';
import AddProduct from './pages/AddProduct';
import CheckOut from './pages/CheckOut';
import Cart from './pages/Cart';
import Brand from './pages/Brand';
import Login from './pages/Login';
import OrderSuccess from './pages/OrderSuccess';
import Footer from './pages/Footer';
import { CartProvider } from './pages/CartContext';
import { ProductProvider } from './pages/ProductContext';

const App = () => {
  const [user, setUser] = useState(null);

  return (
    <div className="app-container">
      <BrowserRouter>
        <ProductProvider>
          <CartProvider>
            <Navbar user={user} setUser={setUser} />
            <div className="content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/add-product" element={<AddProduct />} />
                <Route path="/checkout" element={<CheckOut />} />
                <Route path="/order-success" element={<OrderSuccess />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/brand/:brandName" element={<Brand />} />
                <Route path="/login" element={<Login setUser={setUser} />} />
              </Routes>
            </div>
            <Footer />
          </CartProvider>
        </ProductProvider>
      </BrowserRouter>
    </div>
  );
};

export default App;
