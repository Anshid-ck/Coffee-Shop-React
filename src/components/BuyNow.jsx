import React, { useEffect, useState } from 'react';
import { Container, Form, Button, Alert, ListGroup } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';
import { ToastContainer, toast, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const BuyNow = () => {
    const location = useLocation();
    const [cartItems, setCartItems] = useState([]);
    const [sizes, setSizes] = useState({});
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        address: '',
        paymentMethod: 'credit-card',
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        if (location.state?.item) {
            const singleItem = location.state.item;
            let currentCart = JSON.parse(localStorage.getItem('cart')) || [];
            const existingItem = currentCart.find(item => item.id === singleItem.id);
      
            if (existingItem) {
              existingItem.quantity += 1;
            } else {
              currentCart.push({ ...singleItem, quantity: 1 });
            }
      
            let currentSizes = JSON.parse(localStorage.getItem('cartSizes')) || {};
            if (!currentSizes[singleItem.id]) {
              currentSizes[singleItem.id] = 'S';
            }
      
            setCartItems(currentCart);
            setSizes(currentSizes);
            localStorage.setItem('cart', JSON.stringify(currentCart));
            localStorage.setItem('cartSizes', JSON.stringify(currentSizes));
          } else {
            const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
            const savedSizes = JSON.parse(localStorage.getItem('cartSizes')) || {};
            setCartItems(savedCart);
            setSizes(savedSizes);
          }
        }, [location.state]);
      
        const handleChange = (e) => {
          setFormData({ ...formData, [e.target.name]: e.target.value });
        };
      
        const handleSubmit = (e) => {
          e.preventDefault();
          if (!formData.name || !formData.email || !formData.address) {
            setError('Please fill in all fields');
            return;
          }
      
          const total = calculateTotal();
          const order = {
            id: Date.now(),
            items: cartItems,
            sizes: sizes,
            total: total,
            customer: formData,
            date: new Date().toISOString(),
          };
      
          let orderHistory = JSON.parse(localStorage.getItem('orderHistory')) || [];
          orderHistory.push(order);
          localStorage.setItem('orderHistory', JSON.stringify(orderHistory));
      
          setSuccess('Order placed successfully!');
          toast.success('Order placed successfully!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            newestOnTop: false,
            closeOnClick: true,
            rtl: false,
            pauseOnFocusLoss: true,
            draggable: true,
            pauseOnHover: true,
            theme: "colored",
            transition: Slide
          });
      
        };
      
        const calculateTotal = () => {
          return cartItems.reduce((total, item) => {
            const price = parseFloat(item.price.replace('Rs.', '').replace('$', '')) || 0;
            return total + (price * item.quantity);
          }, 0).toFixed(2);
        };
      
        const calculateSubtotal = (item) => {
          const price = parseFloat(item.price.replace('Rs.', '').replace('$', '')) || 0;
          return (price * item.quantity).toFixed(2);
        };
      
        if (cartItems.length === 0) return <p className='text-center py-5'>No items in cart for checkout.</p>;
        
    return (
        <div className='py-5'>
            <Container>
                <h1 className='text-4xl font-bold font-cursive text-amber-900 text-center mb-5'>Checkout</h1>

                <h3 className='font-semibold mb-4'>Order Summary</h3>
                <ListGroup className='mb-3'>
                    {cartItems.map((item, index) => (
                        <ListGroup.Item key={index} className='d-flex justify-content-between align-items-center'>
                            <div>
                                {item.name} (Qty: {item.quantity}) - Size: {sizes[item.id] || 'S'}
                            </div>
                            <div>
                                Rs.{calculateSubtotal(item)}
                            </div>
                        </ListGroup.Item>
                    ))}
                    <ListGroup.Item className='font-semibold'>
                        Total: Rs.{calculateTotal()}
                    </ListGroup.Item>
                </ListGroup>

                {error && <Alert variant="danger" onClose={() => setError('')} dismissible>{error}</Alert>}
                {success && <Alert variant="success" onClose={() => setSuccess('')} dismissible>{success}</Alert>}

                <Form onSubmit={handleSubmit} className='mt-5'>
                    <Form.Group controlId="formName" className='mb-3'>
                        <Form.Label>Name</Form.Label>
                        <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your name" />
                    </Form.Group>

                    <Form.Group controlId="formEmail" className='mb-3'>
                        <Form.Label>Email</Form.Label>
                        <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" />
                    </Form.Group>

                    <Form.Group controlId="formAddress" className='mb-3'>
                        <Form.Label>Address</Form.Label>
                        <Form.Control as="textarea" name="address" value={formData.address} onChange={handleChange} placeholder="Enter your address" />
                    </Form.Group>

                    <Form.Group controlId="formPayment" className='mb-3'>
                        <Form.Label>Payment Method</Form.Label>
                        <Form.Select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange}>
                            <option value="credit-card">Credit Card</option>
                            <option value="paypal">PayPal</option>
                            <option value="cash-on-delivery">Cash on Delivery</option>
                        </Form.Select>
                    </Form.Group>

                    <Button variant="dark" type="submit">Place Order</Button>
                </Form>
            </Container>
            <ToastContainer />
        </div>
    );
};

export default BuyNow;