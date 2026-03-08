import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Loader from '../components/Loader';
import api from '../services/api';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      console.log('Fetching product:', id);
      // GET /api/products/:id
      const response = await api.get(`/products/${id}`);
      console.log('Product response:', response.data);
      
      setProduct(response.data);
      setError(null);
    } catch (error) {
      console.error('Error fetching product:', error);
      setError(error.response?.data?.message || 'Fetching error');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  if (error) {
    return (
      <>
        <Header />
        <div style={styles.errorContainer}>
          <h2>Error</h2>
          <p>{error}</p>
          <Link to="/products" style={styles.backLink}>
            ← Back to Products
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Header />
        <div style={styles.errorContainer}>
          <h2>Product not found</h2>
          <Link to="/products" style={styles.backLink}>
            ← Back to Products
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div style={styles.container}>
        <Link to="/products" style={styles.backLink}>
          ← Back to Products
        </Link>
        
        <div style={styles.productContainer}>
          {product.image && (
            <img 
              src={product.image} 
              alt={product.name}
              style={styles.image}
            />
          )}
          
          <div style={styles.details}>
            <h1>{product.name}</h1>
            <p style={styles.price}>₹{product.price}</p>
            <p style={styles.description}>{product.description}</p>
            
            <div style={styles.infoBox}>
              <p>
                <strong>Stock Status:</strong>{' '}
                <span style={product.stock > 0 ? styles.inStock : styles.outOfStock}>
                  {product.stock > 0 ? `${product.stock} units available` : 'Out of Stock'}
                </span>
              </p>
            </div>

            <button 
              style={styles.addToCartBtn}
              disabled={product.stock === 0}
            >
              {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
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
  errorContainer: {
    padding: '20px',
    minHeight: 'calc(100vh - 130px)',
    textAlign: 'center',
    paddingTop: '50px'
  },
  backLink: {
    display: 'inline-block',
    marginBottom: '20px',
    color: '#1976d2',
    textDecoration: 'none',
    fontSize: '1.1rem'
  },
  productContainer: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '40px',
    marginTop: '20px'
  },
  image: {
    width: '100%',
    height: '400px',
    objectFit: 'cover',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
  },
  details: {
    padding: '20px'
  },
  price: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#2e7d32',
    margin: '20px 0'
  },
  description: {
    fontSize: '1.1rem',
    lineHeight: '1.6',
    color: '#555',
    margin: '20px 0'
  },
  infoBox: {
    backgroundColor: '#f5f5f5',
    padding: '20px',
    borderRadius: '8px',
    margin: '20px 0'
  },
  inStock: {
    color: '#2e7d32',
    fontWeight: 'bold'
  },
  outOfStock: {
    color: '#c62828',
    fontWeight: 'bold'
  },
  addToCartBtn: {
    backgroundColor: '#1976d2',
    color: 'white',
    border: 'none',
    padding: '15px 30px',
    fontSize: '1.1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    width: '100%',
    '&:disabled': {
      backgroundColor: '#ccc',
      cursor: 'not-allowed'
    }
  }
};

export default ProductDetail;