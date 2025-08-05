import React from 'react';
import Img1 from '../assets/coffee-white.png';
import Img2 from '../assets/coffee2.png';
import { motion } from 'framer-motion';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { FaOpencart } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';

const MenuData = [
    {
        id: 1,
        img: Img2,
        name: "Espresso",
        description: "Lorem ipsum dolor sit amet ipsum dolor sit ametipsum dolor sit amet ipsum dolor sit amet.",
        price: "350",
    },
    {
        id: 2,
        img: Img1,
        name: "Americano",
        description: "Lorem ipsum dolor sit amet ipsum dolor sit ametipsum dolor sit amet ipsum dolor sit amet",
        price: "400",
    },
    {
        id: 3,
        img: Img2,
        name: "Cappuccino",
        description: "Lorem ipsum dolor sit amet ipsum dolor sit ametipsum dolor sit amet ipsum dolor sit amet",
        price: "450",
    },
];

const Menu = () => {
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
        updateCartCount(); // Update cart count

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
        <div id='menu' className='py-5'>
            <Container>
                <div className='text-center mb-5'>
                    <motion.h1
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        className='text-4xl font-bold font-cursive text-amber-900'
                    >
                        Best Coffee for You
                    </motion.h1>
                </div>
                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className='row g-4'
                >
                    {MenuData.map((menu) => (
                        <Col key={menu.id} xs={12} sm={6} md={4} className="d-flex">
                            <Card className='w-100 shadow-sm border-0'>
                                <Card.Img variant="top" src={menu.img} className='p-3' style={{ maxHeight: '200px', objectFit: 'contain' }} />
                                <Card.Body className='text-center'>
                                    <Card.Title className='font-bold'>{menu.name}</Card.Title>
                                    <Card.Text className='text-muted'>{menu.description}</Card.Text>
                                    <div className='d-flex justify-content-between align-items-center'>
                                        <span className='font-semibold'>Rs.{menu.price}</span>
                                        <Button variant="dark" onClick={() => handleAddToCart(menu)}> <FaOpencart /> Add To Cart</Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </motion.div>
            </Container>
        </div>
    );
};

export default Menu;