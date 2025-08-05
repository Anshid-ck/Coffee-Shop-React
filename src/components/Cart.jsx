import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';
import { FaTrash, FaPlus, FaMinus } from 'react-icons/fa';
import { useLocation, useNavigate } from 'react-router-dom';
import { ToastContainer, toast, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Cart = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [sizes, setSizes] = useState({});

  useEffect(() => {
    try {
      const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
      if (Array.isArray(savedCart)) {
        setCartItems(savedCart);
      } else {
        setCartItems([]);
        console.error('Cart data is not an array:', savedCart);
      }
    } catch (error) {
      console.error('Failed to load cart:', error);
      setCartItems([]);
    }

    try {
      const savedSizes = JSON.parse(localStorage.getItem('cartSizes')) || {};
      setSizes(savedSizes);
    } catch (error) {
      console.error('Failed to load cart sizes:', error);
      setSizes({});
    }
  }, []);

  const handleIncrement = (id) => {
    const updatedCart = cartItems.map(item =>
      item && item.id === id ? { ...item, quantity: (item.quantity || 0) + 1 } : item
    ).filter(item => item);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const handleDecrement = (id) => {
    const updatedCart = cartItems.map(item => {
      if (item && item.id === id) {
        if ((item.quantity || 1) > 1) {
          return { ...item, quantity: (item.quantity || 1) - 1 };
        }
      }
      return item;
    }).filter(item => item && (item.quantity || 0) > 0);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const handleRemove = (id) => {
    const updatedCart = cartItems.filter(item => item && item.id !== id);
    const newSizes = { ...sizes };
    delete newSizes[id];
    setSizes(newSizes);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    localStorage.setItem('cartSizes', JSON.stringify(newSizes));

    toast.success("Product removed!", {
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

    window.dispatchEvent(new Event('storage'));
  };

  const handleSizeChange = (id, size) => {
    setSizes(prev => ({
      ...prev,
      [id]: size
    }));
    localStorage.setItem('cartSizes', JSON.stringify({
      ...sizes,
      [id]: size
    }));
  };

  const handleBuyNow = () => {
    navigate('/buy-now', { state: { cart: cartItems } });
  };

  const calculateCartTotal = () => {
    return cartItems.reduce((total, item) => {
      if (!item || !item.price) return total;
      const price = parseFloat(item.price.replace('$', '') || 0);
      return total + (price * (item.quantity || 0));
    }, 0).toFixed(2);
  };

  return (
    <div className='py-5'>
      <Container>
        <h1 className='text-4xl font-bold font-cursive text-amber-900 text-center mb-5'>Your Cart</h1>
        {cartItems.length === 0 ? (
          <p className='text-center'>Your cart is empty.</p>
        ) : (
          <>
            <Row className='g-4'>
              {cartItems.map(item => (
                <Col key={item?.id} md={6} lg={4}>
                  <Card className='shadow-sm border-0 h-100'>
                    <Card.Img variant="top" src={item?.img} className='p-3' style={{ maxHeight: '200px', objectFit: 'contain' }} />
                    <Card.Body className='text-center'>
                      <Card.Title className='font-bold'>{item?.name || 'Unknown Item'}</Card.Title>
                      <Card.Text className='text-muted'>{item?.description || 'No description'}</Card.Text>
                      <Form.Group controlId={`size-${item?.id}`} className='mb-2'>
                        <Form.Label>Size</Form.Label>
                        <Form.Select value={sizes[item?.id] || 'S'} onChange={(e) => handleSizeChange(item?.id, e.target.value)}>
                          <option value="S">Small</option>
                          <option value="M">Medium</option>
                          <option value="L">Large</option>
                        </Form.Select>
                      </Form.Group>
                      <div className='d-flex justify-content-between align-items-center'>
                        <span className='font-semibold'>{item?.price || '$0.00'}</span>
                        <div className='d-flex align-items-center gap-2'>
                          <Button variant="outline-dark" onClick={() => handleDecrement(item?.id)} disabled={!item}><FaMinus /></Button>
                          <span>{item?.quantity || 0}</span>
                          <Button variant="outline-dark" onClick={() => handleIncrement(item?.id)} disabled={!item}><FaPlus /></Button>
                        </div>
                        <Button variant="danger" onClick={() => handleRemove(item?.id)} disabled={!item}><FaTrash /></Button>
                        <Button variant="dark" onClick={handleBuyNow} disabled={!item}>Buy Now</Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
            <div className='mt-5 text-center'>
              <h3 className='font-semibold'>Total: ${calculateCartTotal()}</h3>
              <Button variant="dark" className='mt-3' onClick={handleBuyNow} disabled={cartItems.length === 0}>Proceed to Checkout</Button>
            </div>
          </>
        )}
      </Container>
      <ToastContainer />
    </div>
  );
};

export default Cart;