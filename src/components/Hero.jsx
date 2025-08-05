import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Container, Row, Col, Button, Dropdown } from 'react-bootstrap';
import { TiThMenu } from "react-icons/ti";
import { FaSearch, FaUser, FaOpencart } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";
import coffee from '../assets/coffee5.png';
import Bean1 from '../assets/bean1.png';
import Bean2 from '../assets/bean2.png';
import logo from '../assets/Logo.png';
import Blew from '../assets/Blew.png';
import '../assets/css/index.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const [activeForm, setActiveForm] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();

  // Load initial cart count from localStorage
  useEffect(() => {
    
    const updateCartCount = () => {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        setCartCount(count);
  
        // Update the cart count in the DOM if the element exists
        const cartSpan = document.querySelector('.nav-cart span');
        if (cartSpan) {
          cartSpan.textContent = count;
        }
      };
  
      // Handle click events for search and menu
      const handleClick = (event) => {
        if (event.target.closest('.nav-search')) {
          document.querySelector('.search-bar')?.classList.add('search-bar-active');
        } else if (event.target.closest('.search-cancel')) {
          document.querySelector('.search-bar')?.classList.remove('search-bar-active');
        }
      };
  
      // Handle cart update event to show toast
      const handleCartUpdate = () => {
        showCartUpdateToast();
      };
  
      // Initial load
      updateCartCount();
  
      // Add event listeners
      window.addEventListener('storage', updateCartCount);
      window.addEventListener('cartUpdated', handleCartUpdate); // Listen for cart update event
      document.addEventListener('click', handleClick);
  
      // Cleanup event listeners
      return () => {
        window.removeEventListener('storage', updateCartCount);
        window.removeEventListener('cartUpdated', handleCartUpdate);
        document.removeEventListener('click', handleClick);
      };
    }, []);
  
    // Function to show toast notification
    const showCartUpdateToast = () => {
      toast.success("Item added to cart!", {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "dark",
      });
    };
  
    const openLoginForm = () => setActiveForm('login');
    const openSignupForm = () => setActiveForm('signup');
    const closeForm = () => setActiveForm(null);
  
    const handleCartClick = (e) => {
      e.preventDefault();
      navigate('/cart');
    };
  
    const handleProfileClick = () => navigate('/profile');
    const handleOrdersClick = () => navigate('/order-history');
    const handleLoginClick = () => openLoginForm();
  return (
    <>
      <section id='main'>
        <header>
          <nav className="navigation">
            <input type="checkbox" id='menu-btn' className="menu-btn" />
            <label htmlFor="menu-btn" className="menu-icon">
              <TiThMenu className="menu-icon" />
            </label>
            <div className="side-menu">
              <div className="menu-container">
                <strong>Main Links</strong>
                <label htmlFor="menu-btn" className='close-btn'>
                  <IoCloseSharp />
                </label>
                <ul className='menu'>
                  <li><a href="/">Home</a></li>
                  <li><a href="#menu">Menu</a></li>
                  <li><a href="#products">Products</a></li>
                  <li><a href="#about">About</a></li>
                  <li><a href="#contact">Contact</a></li>
                </ul>
              </div>
            </div>
            <a href="#" className="logo">
              <img src={Blew} alt="Logo" />
              Brew Blend
            </a>
            <div className="nav-btns">
              <a href="#" className="nav-search" onClick={(e) => e.preventDefault()}>
                <FaSearch />
              </a>
              <Dropdown>
                <Dropdown.Toggle as="a" className="nav-user" style={{ cursor: 'pointer', textDecoration: 'none', color: '#3f3f3f' }}>
                  <FaUser />
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item onClick={handleProfileClick}>My Profile</Dropdown.Item>
                  <Dropdown.Item onClick={handleOrdersClick}>My Orders</Dropdown.Item>
                  <Dropdown.Item onClick={handleLoginClick}>Login</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
              <a href="/cart" className="nav-cart" onClick={handleCartClick}>
                <FaOpencart /> <span>{cartCount}</span>
              </a>
            </div>
          </nav>
        </header>

        <div className="main-content">
          <div className="main-content-text">
            <motion.h3 
              initial={{ opacity: 0, x: -50 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              transition={{ duration: 1, delay: 0.2 }} 
              className="text-amber-900 font-cursive text-lg"
            >
              Welcome to Brew Blend___
            </motion.h3>
            <motion.h1 
              initial={{ opacity: 0, x: -60 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              transition={{ duration: 1, delay: 0.4 }} 
              className="text-4xl md:text-6xl font-bold font-cursive2"
            >
              Experience Artisanal <span className="text-amber-900">Coffee</span> at Brew Blend
            </motion.h1>
            <motion.div 
              initial={{ opacity: 0, x: -70 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              transition={{ duration: 1.4, delay: 0.8 }} 
              className="d-flex gap-3 justify-content-center justify-content-md-start mt-4"
            >
              <Button variant="dark" href="#menu">View Menu</Button>
              <Button variant="outline-dark" href="#menu">Our Story</Button>
            </motion.div>
          </div>
          <div className="position-relative">
            <motion.img 
              initial={{ opacity: 0, scale: 0.5 }} 
              whileInView={{ opacity: 1, scale: 1 }} 
              transition={{ duration: 1.5, delay: 0.5 }} 
              src={coffee} 
              className="w-100 h-auto" 
            />
            <motion.img 
              initial={{ opacity: 0, x: 400, scale: 0.7 }} 
              whileInView={{ opacity: 1, x: 0, scale: 1, rotate: 45 }} 
              transition={{ duration: 1.8, delay: 0.8 }} 
              src={Bean2} 
              alt="" 
              className="position-absolute bottom-0 left-0 w-20 rotate-45 d-none d-md-block" 
            />
            <motion.img 
              initial={{ opacity: 0, x: 600, y: 200, scale: 0.7 }} 
              whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }} 
              transition={{ duration: 1.8, delay: 0.8 }} 
              src={Bean1} 
              alt="" 
              className="position-absolute top-0 left-0 w-20 d-none d-md-block" 
            />
            <motion.img 
              initial={{ opacity: 0, x: -100, y: 100, scale: 0.7 }} 
              whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: -45 }} 
              transition={{ duration: 1.8, delay: 0.8 }} 
              src={Bean2} 
              alt="" 
              className="position-absolute top-0 right-0 w-20 -rotate-45 d-none d-md-block" 
            />
          </div>
        </div>
      </section>

      <div className="search-bar">
        <form className="search-input">
          <input type="text" name='search' placeholder='Search For Product' />
          <button type="button" className='search-cancel' onClick={(e) => e.preventDefault()}>
            <IoCloseSharp className='search-cancel-icon' />
          </button>
        </form>
      </div>

      {(activeForm === 'login' || activeForm === 'signup') && (
        <div className={`form ${activeForm === 'login' ? 'login-active' : 'sign-up-active'}`}>
          {activeForm === 'login' && (
            <div className="login-form">
              <button type="button" className="form-cancel" onClick={closeForm}>
                <IoCloseSharp className="form-cancel-icon" />
              </button>
              <strong>Login</strong>
              <form>
                <input type="text" placeholder="Enter Email/Mobile number" className="login-input" required />
                <button className="otp-btn">Request OTP</button>
              </form>
              <div className="form-btns">
                <p className="login-signup">New to Brew Blend? <a href="#" onClick={(e) => { e.preventDefault(); openSignupForm(); }}>Create an account</a></p>
              </div>
            </div>
          )}
          {activeForm === 'signup' && (
            <div className="sign-up-form">
              <button type="button" className="form-cancel" onClick={closeForm}>
                <IoCloseSharp className="form-cancel-icon" />
              </button>
              <strong>Sign Up</strong>
              <form>
                <input type="text" placeholder="Mobile number" className="login-input" required />
                <button className="otp-btn">Request OTP</button>
              </form>
              <div className="form-btns">
                <p className="already-account">Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); openLoginForm(); }}>Login</a></p>
              </div>
            </div>
          )}
        </div>
      )}

      <ToastContainer />
    </>
  );
};

export default Hero;