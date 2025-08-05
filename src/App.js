import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Products from './components/Products';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cart from './components/Cart';
import 'bootstrap/dist/css/bootstrap.min.css';
import BuyNow from './components/BuyNow';
import OrderHistory from './components/OrderHistory';


const App = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Hero />
            <Menu />
            <Products />
            <About/>
            <Contact />
            <Footer />
          </>
        }
      />
      <Route path="/" element={<Menu />} />
      <Route path="/products" element={<Products />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/buy-now" element={<BuyNow />} />
      <Route path="/order-history" element={<OrderHistory />} />
    </Routes>
  );
};

export default App;
