import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { FaTrash } from 'react-icons/fa';
import { ToastContainer, toast, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    try {
      const savedOrders = JSON.parse(localStorage.getItem('orderHistory')) || [];
      if (Array.isArray(savedOrders)) {
        setOrders(savedOrders);
      } else {
        setOrders([]);
        console.error('Order history is not an array:', savedOrders);
      }
    } catch (error) {
      console.error('Failed to load order history:', error);
      setOrders([]);
    }
  }, []);

  const handleRemoveOrder = (orderId) => {
    const updatedOrders = orders.filter(order => order.id !== orderId);
    setOrders(updatedOrders);
    localStorage.setItem('orderHistory', JSON.stringify(updatedOrders));

    toast.success("Order removed!", {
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

  if (!orders.length) {
    return <p className='text-center py-5'>No orders yet.</p>;
  }

  return (
    <div className='py-5'>
      <Container>
        <h1 className='text-4xl font-bold font-cursive text-amber-900 text-center mb-5'>My Orders</h1>
        <Row className='g-4'>
          {orders.map((order) => (
            <Col key={order.id} md={12}>
              <Card className='shadow-sm border-0'>
                <Card.Body className='text-center'>
                  <Card.Title className='font-bold'>Order #{order.id}</Card.Title>
                  <Card.Text>
                    {order.items?.map((item, index) => (
                      <div key={index}>
                        <strong>Item:</strong> {item?.name || 'Unknown Item'}<br />
                        <strong>Quantity:</strong> {item?.quantity || 0}<br />
                        <strong>Size:</strong> {order.sizes?.[item?.id] || 'N/A'}<br />
                        <strong>Subtotal:</strong> Rs.{(
                          parseFloat(item?.price?.replace('Rs.', '').replace('$', '') || 0) * 
                          (item?.quantity || 0)
                        ).toFixed(2)}<br />
                      </div>
                    ))}
                    <strong>Total:</strong> Rs.{order.total || '0.00'}<br />
                    <strong>Customer:</strong> {order.customer?.name || 'Unknown Customer'}<br />
                    <strong>Date:</strong> {new Date(order.date).toLocaleDateString() || 'Unknown Date'}<br />
                    <strong>Payment Method:</strong> {order.customer?.paymentMethod || 'Unknown'}
                  </Card.Text>
                  <Button variant="danger" onClick={() => handleRemoveOrder(order.id)}>
                    <FaTrash /> Remove Order
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
      <ToastContainer />
    </div>
  );
};

export default OrderHistory;