import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Loader from '../components/Loader';
import api from '../services/api';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');

    if (!token || !user) {
      navigate('/user/login');
      return;
    }

    fetchUserOrders();
  }, []);

  const fetchUserOrders = async () => {
    try {
      // Note: Backend me user ke hisaab se orders filter karne ka endpoint nahi hai
      // Agar endpoint nahi hai to saare orders ayenge
      const response = await api.get('/orders');
      console.log('All orders:', response.data);
      
      const user = JSON.parse(localStorage.getItem('user'));
      const userId = user._id || user.id;
      
      // Filter orders for current user
      const userOrders = response.data.filter(order => order.userId === userId);
      setOrders(userOrders);
      
    } catch (error) {
      console.error('Error fetching orders:', error);
      setError('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return '#ff9800';
      case 'Processing': return '#2196f3';
      case 'Shipped': return '#9c27b0';
      case 'Delivered': return '#4caf50';
      case 'Cancelled': return '#f44336';
      default: return '#666';
    }
  };

  if (loading) return <Loader />;

  return (
    <>
      <Header />
      <div style={styles.container}>
        <h1>My Orders</h1>
        
        {error && <div style={styles.error}>{error}</div>}
        
        {orders.length === 0 ? (
          <div style={styles.noOrders}>
            <p>You haven't placed any orders yet.</p>
            <button onClick={() => navigate('/products')} style={styles.shopBtn}>
              Start Shopping
            </button>
          </div>
        ) : (
          <div style={styles.ordersList}>
            {orders.map((order, index) => (
              <div key={index} style={styles.orderCard}>
                <div style={styles.orderHeader}>
                  <span>Order #{index + 1}</span>
                  <span style={{
                    ...styles.status,
                    backgroundColor: getStatusColor(order.status || 'Pending')
                  }}>
                    {order.status || 'Pending'}
                  </span>
                </div>
                
                <div style={styles.orderBody}>
                  <p><strong>Address:</strong> {order.address}</p>
                  <p><strong>Payment:</strong> {order.payment}</p>
                  
                  <div style={styles.products}>
                    <strong>Products:</strong>
                    {order.products.map((product, i) => (
                      <div key={i} style={styles.productItem}>
                        <span>{product.name || `Product ${product.productId}`}</span>
                        <span>Qty: {product.quantity}</span>
                        <span>₹{product.price}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div style={styles.orderFooter}>
                    <strong>Total:</strong>
                    <strong>₹{order.totalAmount || order.products.reduce((sum, p) => sum + (p.price * p.quantity), 0)}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

const styles = {
  container: {
    padding: '20px',
    minHeight: 'calc(100vh - 130px)',
    maxWidth: '800px',
    margin: '0 auto'
  },
  error: {
    backgroundColor: '#ffebee',
    color: '#c62828',
    padding: '15px',
    borderRadius: '4px',
    marginBottom: '20px',
    textAlign: 'center'
  },
  noOrders: {
    textAlign: 'center',
    padding: '50px',
    backgroundColor: '#f5f5f5',
    borderRadius: '8px'
  },
  ordersList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    marginTop: '20px'
  },
  orderCard: {
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    overflow: 'hidden'
  },
  orderHeader: {
    backgroundColor: '#f5f5f5',
    padding: '15px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #ddd'
  },
  status: {
    padding: '5px 10px',
    borderRadius: '4px',
    color: 'white',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  orderBody: {
    padding: '15px'
  },
  products: {
    marginTop: '15px',
    padding: '10px',
    backgroundColor: '#f9f9f9',
    borderRadius: '4px'
  },
  productItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '5px 0',
    borderBottom: '1px dashed #ddd'
  },
  orderFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '15px',
    paddingTop: '10px',
    borderTop: '2px solid #ddd',
    fontSize: '1.1rem'
  },
  shopBtn: {
    backgroundColor: '#4caf50',
    color: 'white',
    padding: '12px 24px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
    marginTop: '20px'
  }
};

export default MyOrders;