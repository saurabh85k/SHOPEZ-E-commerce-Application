import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Loader from '../components/Loader';
import api from '../services/api';

const UserDashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    const isAdmin = localStorage.getItem('isAdmin');
    
    if (!token || isAdmin === 'true') {
      navigate('/user/login');
      return;
    }
    
    if (userData) {
      setUser(JSON.parse(userData));
    }
    
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('isAdmin');
    navigate('/user/login');
  };

  if (loading) return <Loader />;

  return (
    <>
      <Header />
      <div style={styles.container}>
        <div style={styles.header}>
          <h1>User Dashboard</h1>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Logout
          </button>
        </div>
        
        <div style={styles.welcomeCard}>
          <h2>Welcome, {user?.name || 'User'}!</h2>
          <p>Email: {user?.email}</p>
        </div>
        
        <div style={styles.productsSection}>
          <h2>Browse Products</h2>
          <button 
            style={styles.shopBtn}
            onClick={() => navigate('/products')}
          >
            Shop Now
          </button>
        </div>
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
  welcomeCard: {
    backgroundColor: '#e8f5e8',
    padding: '30px',
    borderRadius: '8px',
    marginBottom: '30px',
    textAlign: 'center'
  },
  productsSection: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    textAlign: 'center'
  },
  shopBtn: {
    backgroundColor: '#4caf50',
    color: 'white',
    border: 'none',
    padding: '15px 30px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
    marginTop: '15px'
  }
};

export default UserDashboard;