import React from "react";
import Slider from "react-slick";
import { Card, Button, Container, Row, Col } from "react-bootstrap";
import { motion } from 'framer-motion';
import NescafeImg from "../assets/Nescafe.png";
import NescafeGold from "../assets/Nescafe-gold.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaOpencart } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';

const products = [
  {
    id: 1,
    name: "Nescafe Classic",
    description: "Strong and bold espresso shot to kickstart your day.",
    price: "500",
    img: NescafeImg,
  },
  {
    id: 2,
    name: "Nescafe Gold",
    description: "Smooth and creamy blend with perfect foam.",
    price: "600",
    img: NescafeGold,
  },
  {
    id: 3,
    name: "Iced Coffee",
    description: "Chilled coffee for a refreshing boost.",
    price: "800",
    img: NescafeImg, // Use placeholder or another real image
  },
  {
    id: 4,
    name: "Cappuccino",
    description: "Rich milk and espresso with a silky finish.",
    price: "200",
    img: NescafeGold, // Use placeholder or another real image
  },
];

const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
};

const Products = () => {
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingProduct = cart.find(item => item.id === product.id);
    
    if (existingProduct) {
      existingProduct.quantity = (existingProduct.quantity || 1) + 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount(); // Update cart count in Hero

    // Dispatch events to notify other components
    window.dispatchEvent(new Event('storage')); // Notify storage change
    window.dispatchEvent(new Event('cartUpdated')); // Notify cart update for toast
  };

  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartElement = document.querySelector('.nav-cart span');
    if (cartElement) {
      cartElement.textContent = cartCount;
    }
  };

  return (
    <Container className="py-5">
      <div className="text-center mb-5">
        <motion.h1
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="text-4xl font-bold font-cursive text-amber-900"
        >
          Our Products for You
        </motion.h1>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 0.5 }}
      >
        <Slider {...sliderSettings}>
          {products.map((product) => (
            <div key={product.id} className="p-2">
              <Card className="shadow-sm border-0 h-100">
                <Card.Img
                  variant="top"
                  src={product.img}
                  className="p-3"
                  style={{ height: "200px", objectFit: "contain" }}
                />
                <Card.Body className="text-center d-flex flex-column justify-content-between">
                  <Card.Title className="fw-bold">{product.name}</Card.Title>
                  <Card.Text className="text-muted">{product.description}</Card.Text>
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <span className="fw-semibold">Rs.{product.price}</span>
                    <Button variant="dark" onClick={() => handleAddToCart(product)}> <FaOpencart /> Add To Cart</Button>
                  </div>
                </Card.Body>
              </Card>
            </div>
          ))}
        </Slider>
      </motion.div>
    </Container>
  );
};

export default Products;