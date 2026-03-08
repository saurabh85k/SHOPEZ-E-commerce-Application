import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Loader from '../components/Loader';
import api from '../services/api';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const isAdmin = localStorage.getItem('isAdmin');

    if (!token || !isAdmin) {
      navigate('/admin/login');
      return;
    }

    fetchAllOrders();
  }, []);

  const fetchAllOrders = async () => {
    try {
      // GET /api/orders - admin only
      const response = await api.get('/orders');
      console.log('All orders:', response.data);
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setError('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <>
      <Header />
      <div style={styles.container}>
        <h1>All Orders (Admin)</h1>
        
        {error && <div style={styles.error}>{error}</div>}
        
        {orders.length === 0 ? (
          <p>No orders found</p>
        ) : (
          <div style={styles.ordersList}>
            {orders.map((order, index) => (
              <div key={index} style={styles.orderCard}>
                <h3>Order #{index + 1}</h3>
                <p><strong>User ID:</strong> {order.userId}</p>
                <p><strong>Address:</strong> {order.address}</p>
                <p><strong>Payment:</strong> {order.payment}</p>
                <p><strong>Products:</strong> {order.products?.length || 0} items</p>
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
    maxWidth: '1200px',
    margin: '0 auto'
  },
  error: {
    backgroundColor: '#ffebee',
    color: '#c62828',
    padding: '15px',
    borderRadius: '4px',
    marginBottom: '20px'
  },
  ordersList: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '20px',
    marginTop: '20px'
  },
  orderCard: {
    backgroundColor: 'white',
    padding: '15px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  }
};

export default AdminOrders;