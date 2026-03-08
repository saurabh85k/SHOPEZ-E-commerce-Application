import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const NotFound = () => {
  return (
    <>
      <Header />
      <div style={styles.container}>
        <h1 style={styles.heading}>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you're looking for doesn't exist.</p>
        <Link to="/" style={styles.link}>Go back to Home</Link>
      </div>
      <Footer />
    </>
  );
};

const styles = {
  container: {
    padding: '20px',
    minHeight: 'calc(100vh - 130px)',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'
  },
  heading: {
    fontSize: '4rem',
    margin: '0'
  },
  link: {
    display: 'inline-block',
    backgroundColor: '#333',
    color: 'white',
    padding: '10px 20px',
    textDecoration: 'none',
    borderRadius: '4px',
    marginTop: '20px'
  }
};

export default NotFound;