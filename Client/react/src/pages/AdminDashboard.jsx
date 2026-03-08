import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Loader from '../components/Loader';
import api from '../services/api';

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Check if admin is logged in
    const token = localStorage.getItem('token');
    const isAdmin = localStorage.getItem('isAdmin');
    
    if (!token || !isAdmin) {
      navigate('/admin/login');
      return;
    }
    
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      // GET /api/orders - admin only
      const response = await api.get('/orders');
      console.log('Orders:', response.data);
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setError('Failed to fetch orders');
      
      if (error.response?.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('isAdmin');
        navigate('/admin/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('isAdmin');
    navigate('/admin/login');
  };

  if (loading) return <Loader />;

  return (
    <>
      <Header />
      <div style={styles.container}>
        <div style={styles.header}>
          <h1>Admin Dashboard</h1>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Logout
          </button>
        </div>
        
        {error && <div style={styles.error}>{error}</div>}
        
        <h2 style={styles.sectionTitle}>All Orders</h2>
        
        {orders.length === 0 ? (
          <p style={styles.noOrders}>No orders found</p>
        ) : (
          <div style={styles.tableContainer}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>User</th>
                  <th>Products</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order._id}>
                    <td>{order._id}</td>
                    <td>{order.user?.name || order.userId}</td>
                    <td>{order.products?.length || 0} items</td>
                    <td>₹{order.totalAmount || order.total}</td>
                    <td>
                      <span style={{
                        ...styles.status,
                        backgroundColor: order.status === 'delivered' ? '#4caf50' : 
                                      order.status === 'processing' ? '#ff9800' : '#f44336'
                      }}>
                        {order.status || 'pending'}
                      </span>
                    </td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px'
  },
  logoutBtn: {
    backgroundColor: '#f44336',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px'
  },
  sectionTitle: {
    marginBottom: '20px',
    color: '#333'
  },
  error: {
    backgroundColor: '#ffebee',
    color: '#c62828',
    padding: '15px',
    borderRadius: '4px',
    marginBottom: '20px'
  },
  noOrders: {
    textAlign: 'center',
    padding: '40px',
    backgroundColor: '#f5f5f5',
    borderRadius: '8px',
    color: '#666'
  },
  tableContainer: {
    overflowX: 'auto',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    minWidth: '800px'
  },
  status: {
    padding: '5px 10px',
    borderRadius: '4px',
    color: 'white',
    fontSize: '12px',
    fontWeight: 'bold'
  }
};

export default AdminDashboard;