import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Loader from '../components/Loader';
import api from '../services/api';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      console.log('Fetching products from backend...');
      const response = await api.get('/products');
      console.log('Products received:', response.data);
      
      // Backend se products array aata hai
      setProducts(response.data);
      setError(null);
    } catch (error) {
      console.error('Error fetching products:', error);
      setError('Products fetch karne me error');
    } finally {
      setLoading(false);
    }
  };

  // Add to Cart function - Local Storage me save karo
  const addToCart = (product) => {
    try {
      // 1. Pehle se existing cart lo
      const existingCart = localStorage.getItem('cart');
      let cart = existingCart ? JSON.parse(existingCart) : [];
      
      // 2. Check karo product already cart me hai?
      const existingItem = cart.find(item => item._id === product._id);
      
      if (existingItem) {
        // Agar hai to quantity badhao
        existingItem.quantity += 1;
        console.log('Product quantity increased:', existingItem);
      } else {
        // Naya product hai to add karo with quantity 1
        const cartItem = {
          _id: product._id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1
        };
        cart.push(cartItem);
        console.log('New product added to cart:', cartItem);
      }
      
      // 3. Updated cart wapas local storage me save karo
      localStorage.setItem('cart', JSON.stringify(cart));
      
      // 4. User ko batado
      alert(`${product.name} added to cart!`);
      
      // Optional: Cart count show karne ke liye event trigger karo
      window.dispatchEvent(new Event('cartUpdated'));
      
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Cart me add karne me error');
    }
  };

  if (loading) return <Loader />;

  if (error) {
    return (
      <>
        <Header />
        <div style={styles.errorContainer}>
          <h2 style={{ color: 'red' }}>{error}</h2>
          <button onClick={fetchProducts} style={styles.retryBtn}>
            Retry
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
        <h1>Our Products</h1>
        
        {products.length === 0 ? (
          <p>No products available</p>
        ) : (
          <div style={styles.grid}>
            {products.map(product => (
              <div key={product._id} style={styles.card}>
                {product.image && (
                  <img 
                    src={product.image} 
                    alt={product.name}
                    style={styles.image}
                  />
                )}
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <p style={styles.price}>₹{product.price}</p>
                <p style={product.stock > 0 ? styles.inStock : styles.outOfStock}>
                  {product.stock > 0 ? `In Stock: ${product.stock}` : 'Out of Stock'}
                </p>
                
                <div style={styles.buttonGroup}>
                  <Link to={`/product/${product._id}`} style={styles.detailBtn}>
                    View Details
                  </Link>
                  
                  <button 
                    onClick={() => addToCart(product)}
                    style={product.stock > 0 ? styles.cartBtn : styles.disabledBtn}
                    disabled={product.stock === 0}
                  >
                    {product.stock > 0 ? 'Add to Cart 🛒' : 'Out of Stock'}
                  </button>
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

// Styles
const styles = {
  container: {
    padding: '20px',
    minHeight: 'calc(100vh - 130px)',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  errorContainer: {
    textAlign: 'center',
    padding: '50px'
  },
  retryBtn: {
    backgroundColor: '#1976d2',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '4px',
    cursor: 'pointer',
    marginTop: '20px'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px',
    marginTop: '20px'
  },
  card: {
    border: '1px solid #ddd',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    backgroundColor: 'white'
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderRadius: '4px',
    marginBottom: '10px'
  },
  price: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#2e7d32',
    margin: '10px 0'
  },
  inStock: {
    color: '#2e7d32',
    fontSize: '0.9rem'
  },
  outOfStock: {
    color: '#c62828',
    fontSize: '0.9rem'
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
    marginTop: '15px'
  },
  detailBtn: {
    flex: 1,
    backgroundColor: '#1976d2',
    color: 'white',
    padding: '10px',
    textDecoration: 'none',
    borderRadius: '4px',
    textAlign: 'center',
    fontSize: '14px'
  },
  cartBtn: {
    flex: 1,
    backgroundColor: '#4caf50',
    color: 'white',
    border: 'none',
    padding: '10px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px'
  },
  disabledBtn: {
    flex: 1,
    backgroundColor: '#ccc',
    color: '#666',
    border: 'none',
    padding: '10px',
    borderRadius: '4px',
    cursor: 'not-allowed',
    fontSize: '14px'
  }
};

export default Products;