//import React from 'react';
import React, { useState, useEffect } from 'react';  // 👈 Dono import karo
import { Link } from 'react-router-dom';

const Header = () => {
    const [cartCount, setCartCount] = useState(0);

  // Cart count update karne ke liye
  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      const count = cart.reduce((total, item) => total + item.quantity, 0);
      setCartCount(count);
    };

    updateCartCount();

    // Event listener for cart updates
    window.addEventListener('cartUpdated', updateCartCount);
    return () => window.removeEventListener('cartUpdated', updateCartCount);
  }, []);
    return (
        <header style={headerStyle}>
            <div style={logoStyle}>
                <Link to="/" style={linkStyle}>MyApp</Link>
            </div>
            <nav>
                <ul style={navStyle}>
                    <li style={navItemStyle}><Link to="/" style={linkStyle}>Home</Link></li>
                    <li style={navItemStyle}><Link to="/about" style={linkStyle}>About</Link></li>
                    <li style={navItemStyle}><Link to="/products" style={linkStyle}>Products</Link></li>
                    <li style={navItemStyle}><Link to="/cart" style={linkStyle}>Cart 🛒</Link></li>
                    <li style={navItemStyle}><Link to="/user/orders" style={linkStyle}>My Orders</Link></li>
                    <li style={navItemStyle}><Link to="/contact" style={linkStyle}>Contact</Link></li>
                    <li style={navItemStyle}><Link to="/user/login" style={linkStyle}>User Login</Link></li>
                    <li style={navItemStyle}><Link to="/admin/login" style={linkStyle}>Admin</Link></li>
                </ul>
            </nav>
        </header>
    );
};

// 👇 YAHAN SAB STYLES DEFINE KARO
const headerStyle = {
    backgroundColor: '#333',
    color: 'white',
    padding: '1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
};

const logoStyle = {
    fontSize: '1.5rem',
    fontWeight: 'bold'
};

const navStyle = {
    display: 'flex',
    listStyle: 'none',
    margin: 0,
    padding: 0
};

const navItemStyle = {   // 👈 YEH DEFINE KARNA THA
    marginLeft: '1rem'
};

const linkStyle = {
    color: 'white',
    textDecoration: 'none'
};

export default Header;