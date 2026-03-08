import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import api from '../services/api';

const CreateOrder = () => {
  const [cart, setCart] = useState([]);
  const [formData, setFormData] = useState({
    address: '',
    payment: 'COD'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Cart localStorage se lo
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    } else {
      alert('Your cart is empty!');
      navigate('/products');
    }
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const user = JSON.parse(localStorage.getItem('user'));

      if (!token || !user) {
        alert('Please login first');
        navigate('/user/login');
        return;
      }

      // Order data prepare karo - backend ke schema ke according
      const orderData = {
        userId: user._id || user.id,  // User ID
        products: cart.map(item => ({
          productId: item._id || item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        address: formData.address,
        payment: formData.payment,
        totalAmount: calculateTotal()
      };

      console.log('Sending order:', orderData);

      // POST /api/orders/create
      const response = await api.post('/orders/create', orderData);
      console.log('Order response:', response.data);

      // Cart empty karo
      localStorage.removeItem('cart');
      
      alert('Order placed successfully!');
      navigate('/user/orders');
      
    } catch (error) {
      console.error('Order error:', error);
      setError(error.response?.data?.message || 'Order failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <>
        <Header />
        <div style={styles.emptyCart}>
          <h2>Your cart is empty</h2>
          <button onClick={() => navigate('/products')} style={styles.shopBtn}>
            Continue Shopping
          </button>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div style={styles.container}>
        <h1>Create Order</h1>
        
        <div style={styles.content}>
          {/* Order Summary */}
          <div style={styles.summary}>
            <h2>Order Summary</h2>
            {cart.map((item, index) => (
              <div key={index} style={styles.item}>
                <span>{item.name} x {item.quantity}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
            <div style={styles.total}>
              <strong>Total:</strong>
              <strong>₹{calculateTotal()}</strong>
            </div>
          </div>

          {/* Order Form */}
          <form onSubmit={handleSubmit} style={styles.form}>
            <h2>Delivery Details</h2>
            
            {error && <div style={styles.error}>{error}</div>}
            
            <div style={styles.formGroup}>
              <label htmlFor="address">Delivery Address:</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                style={styles.textarea}
                placeholder="Enter your full address"
                rows="4"
              />
            </div>
            
            <div style={styles.formGroup}>
              <label htmlFor="payment">Payment Method:</label>
              <select
                id="payment"
                name="payment"
                value={formData.payment}
                onChange={handleChange}
                required
                style={styles.select}
              >
                <option value="COD">Cash on Delivery</option>
                <option value="Card">Credit/Debit Card</option>
                <option value="UPI">UPI</option>
              </select>
            </div>
            
            <button 
              type="submit" 
              style={styles.button}
              disabled={loading}
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
            
            <button 
              type="button" 
              onClick={() => navigate('/products')}
              style={styles.backBtn}
            >
              Continue Shopping
            </button>
          </form>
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
  emptyCart: {
    textAlign: 'center',
    padding: '50px',
    minHeight: 'calc(100vh - 130px)'
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '30px',
    marginTop: '20px'
  },
  summary: {
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '8px',
    height: 'fit-content'
  },
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 0',
    borderBottom: '1px solid #ddd'
  },
  total: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '15px 0',
    fontSize: '1.2rem',
    fontWeight: 'bold'
  },
  form: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  formGroup: {
    marginBottom: '20px'
  },
  textarea: {
    width: '100%',
    padding: '10px',
    marginTop: '5px',
    borderRadius: '4px',
    border: '1px solid #ddd',
    fontSize: '16px',
    resize: 'vertical'
  },
  select: {
    width: '100%',
    padding: '10px',
    marginTop: '5px',
    borderRadius: '4px',
    border: '1px solid #ddd',
    fontSize: '16px'
  },
  button: {
    backgroundColor: '#4caf50',
    color: 'white',
    padding: '15px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
    width: '100%',
    marginBottom: '10px'
  },
  backBtn: {
    backgroundColor: '#666',
    color: 'white',
    padding: '12px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    width: '100%'
  },
  error: {
    backgroundColor: '#ffebee',
    color: '#c62828',
    padding: '10px',
    borderRadius: '4px',
    marginBottom: '20px',
    textAlign: 'center'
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

export default CreateOrder;